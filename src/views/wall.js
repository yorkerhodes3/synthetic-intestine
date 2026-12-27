import * as THREE from 'three';
import { layers, scene } from '../scenes/jejunum.js';
import { angle, lastStation, radiusAt, sectors, sectionAt } from '../model/teaching.js';

// Each grid retains the source station of every vertex. Only display geometry
// gets peeled or translated; the sampled wall never depends on these buffers.
class SurfaceGrid {
  coordinates = [];
  colors = [];
  uv = [];
  indices = [];

  grid(cols, rows, emit) {
    const base = this.coordinates.length / 3;
    for (let v = 0; v <= rows; v++) {
      for (let u = 0; u <= cols; u++) {
        emit(u, v);
        if (u === cols || v === rows) continue;
        const a = base + v * (cols + 1) + u, b = a + cols + 1;
        this.indices.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }

  finish(material, layer, lifted) {
    const geometry = new THREE.BufferGeometry();
    const vertex = new THREE.BufferAttribute(new Float32Array(this.coordinates.length), 3);
    geometry.setAttribute('position', vertex.setUsage(THREE.DynamicDrawUsage));
    if (this.uv.length) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    if (this.colors.length) geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.setIndex(this.indices);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.userData = { layer, lifted, local: new Float32Array(this.coordinates) };
    return mesh;
  }
}

function wallLayer(material, layer, { cut, view, peeled, lifted, piece, visible }) {
  const grid = new SurfaceGrid();
  const { left, right, arc } = cut;
  const hinge = [];
  const lining = layer === layers.length - 1 ? { bands: [], slice: view === 'cross' ? cut.i : null } : null;
  const start = view === 'long' ? sectors / 2 + 5 : 0;
  const end = view === 'long' ? sectors + 5 : sectors;
  const outer = piece || !visible[layer - 1] || (peeled && layer === peeled);
  const inner = piece || !visible[layer + 1];

  function add(i, j, boundary, edge = false) {
    const theta = angle(j);
    const radius = radiusAt(i, theta, boundary);
    const y = radius * Math.cos(theta), z = radius * Math.sin(theta);
    if (piece && peeled) {
      const r = radiusAt(i, angle(0), boundary);
      hinge.push(r * Math.cos(angle(0)), r * Math.sin(angle(0)), 2.1 - layer * 0.36 + 0.38 * j / arc);
    }
    grid.coordinates.push(i, y, z);
    grid.uv.push(i / lastStation, j / sectors);
    let light = edge ? 1.10 : 1;
    if (boundary === layers.length && !edge) {
      const setback = Math.min(i, lastStation - i);
      light = (1 - Math.min(0.5, setback * 0.022)) * (0.75 + 0.15 * (radiusAt(i, theta, 3) - radius));
    }
    grid.colors.push(light, light, light);
  }

  function face(i0, i1, j0, j1, boundary) {
    grid.grid(i1 - i0, j1 - j0, (u, v) => add(i0 + u, j0 + v, boundary));
  }
  function band(i0, i1, j0, j1) {
    if (outer) face(i0, i1, j0, j1, layer);
    if (inner) face(i0, i1, j0, j1, layer + 1);
    if (lining) lining.bands.push({ i0, i1, j0, j1 });
    if (j1 - j0 < sectors) {
      side(j0, i0, i1);
      side(j1, i0, i1);
    }
  }
  function rim(i, j0, j1) {
    grid.grid(j1 - j0, 1, (u, v) => add(i, j0 + u, layer + v, true));
  }
  function side(j, i0, i1) {
    grid.grid(i1 - i0, 1, (u, v) => add(i0 + u, j, layer + v, true));
  }

  if (view === 'cross') {
    rim(cut.i, start, end);
  } else if (piece) {
    band(left, right, 0, arc);
    rim(left, 0, arc);
    rim(right, 0, arc);
  } else {
    rim(0, start, end);
    rim(lastStation, start, end);
    if (lifted || layer < peeled) {
      // The lengthwise half wraps past sector zero. Only that wrapped end
      // overlaps the window; the ring removes the entire visible arc.
      const gapStart = view === 'long' && arc !== sectors ? sectors : start;
      const gapEnd = Math.min(end, gapStart + arc);
      band(0, left, start, end);
      band(right, lastStation, start, end);
      rim(left, gapStart, gapEnd);
      rim(right, gapStart, gapEnd);
      if (gapStart > start) band(left, right, start, gapStart);
      if (gapEnd < end) band(left, right, gapEnd, end);
    } else {
      band(0, lastStation, start, end);
    }
  }
  const mesh = grid.finish(material, layer, piece && lifted);
  mesh.userData.piece = Boolean(piece);
  if (lining) mesh.userData.lining = lining;
  if (hinge.length) mesh.userData.hinge = new Float32Array(hinge);
  return mesh;
}

// A partial-fill cue only. Intersect the lower mucosal surface at each station.
function fluidPoint(i, fraction) {
  let lo = 0, hi = Math.PI / 2;
  const sign = Math.sign(fraction);
  for (let n = 0; n < 12; n++) {
    const a = (lo + hi) / 2;
    if (-Math.cos(a) * radiusAt(i, Math.PI - sign * a, layers.length) < scene.fluidLine) lo = a;
    else hi = a;
  }
  const theta = Math.PI - fraction * lo;
  const r = radiusAt(i, theta, layers.length) - 0.04;
  return [r * Math.cos(theta), r * Math.sin(theta)];
}

const pools = Array.from({ length: lastStation + 1 }, (_, i) =>
  Array.from({ length: 33 }, (_, n) => fluidPoint(i, n / 16 - 1)));

function fluid(material, view, cut) {
  const grid = new SurfaceGrid();
  const last = view === 'long' ? 16 : 32;
  function edge(i) {
    grid.grid(last, 1, (u, v) => {
      const [y, z] = pools[i][u];
      grid.coordinates.push(i, v ? scene.fluidLine : y, z);
      const light = v ? 1.16 : 0.55;
      grid.colors.push(light, light, light);
    });
  }
  if (view === 'cross') {
    edge(cut.i);
  } else {
    edge(0);
    edge(lastStation);
    grid.grid(lastStation, 12, (i, v) => {
      const fraction = v / 12;
      const ripple = Math.sin(i * 0.8 + v * 0.6) * Math.sin(Math.PI * fraction);
      const z = pools[i][0][1] * (1 - fraction) + pools[i][last][1] * fraction;
      grid.coordinates.push(i, scene.fluidLine + ripple * 0.09, z);
      const light = 0.73 + ripple * 0.08 + 0.22 * Math.sin(fraction * Math.PI);
      grid.colors.push(light, light, light);
    });
    if (view === 'long') {
      grid.grid(lastStation, 1, (i, v) => {
        grid.coordinates.push(i, v ? scene.fluidLine : pools[i][16][0], 0);
        const light = v ? 1.25 : 0.6;
        grid.colors.push(light, light, light);
      });
    }
  }
  return grid.finish(material, null, false);
}

export function wallMeshes(materials, fold, view, stage, visible, showFluidCue = true) {
  const cut = sectionAt(fold, stage.shape);
  const lifted = view !== 'cross' && stage.path === 'lift';
  const peeled = view !== 'cross' && stage.path === 'peel' ? Math.ceil(stage.step) : 0;
  const parts = [];
  layers.forEach((_, layer) => {
    if (!visible[layer]) return;
    const options = { cut, lifted, peeled, visible, view };
    parts.push(wallLayer(materials[layer], layer, options));
    if (view === 'outside' && (lifted || layer < peeled)) {
      parts.push(wallLayer(materials[layer], layer, { ...options, piece: true }));
    }
  });
  if (showFluidCue && visible.every(Boolean) && !(lifted && stage.shape === 'ring')) {
    parts.push(fluid(materials[layers.length], view, cut));
  }
  return parts;
}

export function deform(mesh, sample, peelStep = 0) {
  const { local, hinge, layer } = mesh.userData;
  const peeled = hinge ? Math.min(1, Math.max(0, peelStep - layer)) : 0;
  const pos = mesh.geometry.getAttribute('position');
  const coords = pos.array;
  for (let i = 0; i < local.length; i += 3) {
    const ring = sample.rings[local[i]];
    let y = local[i + 1], z = local[i + 2];
    if (peeled) {
      const curl = peeled * hinge[i + 2];
      const c = Math.cos(curl), s = Math.sin(curl);
      const dy = y - hinge[i], dz = z - hinge[i + 1];
      y = hinge[i] + dy * c + dz * s;
      z = hinge[i + 1] - dy * s + dz * c;
    }
    coords[i] = ring.x - ring.ty * y * ring.scale;
    coords[i + 1] = ring.y + ring.tx * y * ring.scale;
    coords[i + 2] = z * ring.scale;
  }
  pos.needsUpdate = true;
  mesh.geometry.computeVertexNormals();
  mesh.geometry.computeBoundingSphere();
}
