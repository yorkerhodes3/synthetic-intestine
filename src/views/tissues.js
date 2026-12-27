import * as THREE from 'three';
import { layers, scene } from '../scenes/jejunum.js';
import { angle, lastStation, radiusAt, sectors } from '../model/teaching.js';

function noise(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// These generated textures are visual cues, not vascular or histology data.
function tissueTexture(id) {
  const canvas = document.createElement('canvas');
  const size = canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d');
  const random = noise(125);

  const skin = id === 'serosa';
  const longitudinal = id === 'longitudinal';
  const mucosa = id === 'mucosa';
  ctx.fillStyle = '#fffaf5';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 240; i++) {
    const x = random() * size;
    const y = random() * size;
    const r = 15 + random() * 75;
    const cloud = ctx.createRadialGradient(x, y, 1, x, y, r);
    cloud.addColorStop(0, i % 2 ? '#87293822' : '#fff7df72');
    cloud.addColorStop(1, 'transparent');
    ctx.fillStyle = cloud;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.lineCap = 'round';
  ctx.save();
  if (longitudinal || skin) {
    ctx.translate(size, 0);
    ctx.rotate(Math.PI / 2);
  }
  for (let i = 0; i < 2850; i++) {
    const x = random() * size, y = random() * size;
    const length = (mucosa ? 3 : 22) + random() * (skin ? 112 : 65);
    const drift = 2.7 * Math.sin(y / 30) + random() * 4;
    ctx.strokeStyle = i % 3 ? '#7e383433' : '#fffdea88';
    ctx.lineWidth = skin ? 0.6 : random() * 2.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + drift, y + length * 0.55, x + drift * 0.4, y + length);
    ctx.stroke();
  }
  ctx.restore();

  if (skin) {
    function branch(x, y, a, length, width, depth, dark) {
      const endX = x + length * Math.cos(a), endY = y + length * Math.sin(a);
      const turn = (random() - 0.5) * length * 0.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + (endX - x) / 3 + turn, y + (endY - y) / 3,
        x + (endX - x) * 0.7 - turn, y + (endY - y) * 0.7, endX, endY);
      ctx.lineWidth = width * 2.9;
      ctx.strokeStyle = '#972d3b1e';
      ctx.stroke();
      ctx.lineWidth = width;
      ctx.strokeStyle = dark ? '#71445c77' : '#ad30386e';
      ctx.stroke();
      if (depth === 0) return;
      const delta = random() * 0.32 - 0.16;
      branch(endX, endY, a + delta, length * 0.86, width * 0.74, depth - 1, dark);
      branch(endX, endY, a + (random() > 0.5 ? 1 : -1) * (0.4 + random() * 0.65),
        length * 0.58, width * 0.52, depth - 1, dark);
    }
    for (let i = 0; i < 16; i++) {
      const x = 16 + i * 48 + random() * 24;
      for (const dir of [-1, 1]) {
        branch(x, size * 0.55, dir * Math.PI / 2 + random() * 0.6 - 0.3,
          random() * 30 + 46, random() * 2.8 + 1.5, 6, i % 3 === 1);
      }
    }
  }
  const image = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const d = (random() - 0.5) * (mucosa ? 44 : 17);
    for (let k = 0; k < 3; k++) image.data[i + k] += d;
  }
  ctx.putImageData(image, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  map.flipY = false;
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}

export function makeMaterials() {
  const materials = layers.map(({ id, color }) => {
    const map = tissueTexture(id);
    return new THREE.MeshPhongMaterial({
      color, map, vertexColors: true, side: THREE.DoubleSide,
      bumpMap: map, bumpScale: id === 'serosa' ? 0.075 : 0.12,
      specular: id === 'serosa' ? 0x775049 : 0x532c29,
      shininess: id === 'mucosa' ? 27 : 42,
    });
  });
  materials.push(new THREE.MeshPhongMaterial({
    color: 0xbe8943, specular: 0x857351, shininess: 76, vertexColors: true,
    transparent: true, opacity: 0.88, side: THREE.DoubleSide,
  }));
  return materials;
}

function villusShape(detailed) {
  const profile = detailed
    ? [[1.15, -0.28], [1, 0.16], [0.87, 0.63], [0.65, 0.86], [0.36, 0.97], [0, 1]]
    : [[1.1, -0.2], [0.73, 0.75], [0, 1]];
  const shape = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), detailed ? 9 : 5);
  const colors = [];
  const positions = shape.getAttribute('position');
  for (let i = 0; i < positions.count; i++) {
    const t = Math.max(0, positions.getY(i));
    positions.setX(i, positions.getX(i) + 0.28 * t ** 2);
    colors.push(0.38 + t * 0.62, 0.24 + t * 0.76, 0.28 + t * 0.72);
  }
  shape.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return shape;
}

// Material sites are seeded once. The root uses the same diagonal as SurfaceGrid,
// so it stays on the deformed triangle rather than a smoothed copy of the wall.
function villusSites() {
  const random = noise(376);
  const rows = Array.from({ length: lastStation + 1 }, (_, i) =>
    Array.from({ length: sectors + 1 }, (_, j) => {
      const theta = angle(j), r = radiusAt(i, theta, layers.length);
      return { y: r * Math.cos(theta), z: r * Math.sin(theta), r };
    }));
  const blocks = [];
  for (let start = 0; start < lastStation; start += 8) {
    const end = Math.min(start + 8, lastStation);
    const sites = [];
    for (let i = start; i < end; i++) {
      for (let n = 0; n < sectors * 3; n++) {
        const j = Math.floor(n / 3), v = (n % 3 + random()) / 3, u = (n % 2 + random()) / 2;
        const a = rows[i][j], b = rows[i][j + 1], c = rows[i + 1][j], d = rows[i + 1][j + 1];
        const l = Math.min(1 - u, v), r = v - l;
        const theta = angle(j + v) + (random() - 0.5) * 0.3;
        const slope = ((1 - v) * (c.r - a.r) + v * (d.r - b.r)) / scene.step;
        sites.push({
          i, j, u, v,
          ly: a.y * (1 - u - l) + b.y * l, lz: a.z * (1 - u - l) + b.z * l,
          ry: c.y * (u - r) + d.y * r, rz: c.z * (u - r) + d.z * r,
          y: Math.cos(theta), z: Math.sin(theta), slope: 0.8 * slope + (random() - 0.5) * 0.46,
          width: 0.095 + random() * 0.063, height: 0.31 + random() * 0.29,
          aspect: 0.6 + random() * 0.55, tint: 0.21 + random() * 0.68,
        });
      }
    }
    blocks.push({ start, end, sites });
  }
  return { rows, blocks };
}

function sitesForLining({ rows }, block, { bands, slice }) {
  if (slice === null) {
    return block.sites.filter(({ i, j }) => bands.some(({ i0, i1, j0, j1 }) => {
      const sector = j < j0 ? j + sectors : j;
      return i >= i0 && i < i1 && sector >= j0 && sector < j1;
    }));
  }
  // A transverse section shows only profiles intersecting the plane at the ring.
  const profiles = [];
  if (slice < block.start || slice > block.end) return profiles;
  for (const site of block.sites) {
    const distance = Math.abs(site.i + site.u - slice) * scene.step;
    if (distance >= site.width) continue;
    const a = rows[slice][site.j], b = rows[slice][site.j + 1];
    profiles.push({
      ...site, i: slice, u: 0, slope: 0, ry: 0, rz: 0,
      ly: a.y + (b.y - a.y) * site.v, lz: a.z + (b.z - a.z) * site.v,
      width: Math.sqrt(site.width ** 2 - distance ** 2),
    });
  }
  return profiles;
}

export function makeVilli() {
  const atlas = villusSites();
  const fine = villusShape(true), coarse = villusShape(false);
  const close = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 30, specular: 0x865749 });
  const distant = new THREE.MeshPhongMaterial({ vertexColors: true, color: 0xd5b5b5, specular: 0x170b09 });
  const light = new THREE.Color(0xf9ac95), dark = new THREE.Color(0xbe6061);
  const axis = new THREE.Vector3(), inward = new THREE.Vector3(), across = new THREE.Vector3();
  const matrix = new THREE.Matrix4(), color = new THREE.Color();

  function attach(lining) {
    for (const block of atlas.blocks) {
      const sites = sitesForLining(atlas, block, lining.userData.lining);
      if (!sites.length) continue;
      const mesh = new THREE.InstancedMesh(coarse, distant, sites.length);
      mesh.frustumCulled = false;
      sites.forEach((site, i) => mesh.setColorAt(i, color.lerpColors(dark, light, site.tint)));
      mesh.userData = { start: block.start, end: block.end, sites };
      lining.add(mesh);
    }
  }

  function update(lining, sample, pixelsPerMm, cameraStation, inset) {
    for (const mesh of lining.children) {
      const data = mesh.userData;
      const distance = cameraStation == null ? 0 : Math.max(0, data.start - cameraStation, cameraStation - data.end);
      mesh.visible = distance <= 72;
      const detailed = cameraStation == null ? pixelsPerMm >= 15 : distance < (inset ? 12 : 28);
      mesh.geometry = detailed ? fine : coarse;
      mesh.material = cameraStation != null || detailed ? close : distant;
      if (!mesh.visible || data.sample === sample) continue;
      for (let n = 0; n < data.sites.length; n++) {
        const site = data.sites[n], left = sample.rings[site.i], right = sample.rings[site.i + 1];
        const v = site.u, u = 1 - v;
        const a = left.scale * site.ly, b = right.scale * site.ry;
        // Build the local frame directly, using one radial and two tangential axes.
        const { tx, ty } = left;
        axis.set(tx, ty, 0);
        inward.set(ty * site.y, -tx * site.y, -site.z).addScaledVector(axis, site.slope).normalize();
        across.crossVectors(axis, inward).normalize();
        axis.crossVectors(inward, across).multiplyScalar(site.width);
        matrix.makeBasis(axis, inward.multiplyScalar(site.height), across.multiplyScalar(site.width * site.aspect));
        matrix.setPosition(
          u * left.x + v * right.x - a * left.ty - b * right.ty,
          u * left.y + v * right.y + a * left.tx + b * right.tx,
          left.scale * site.lz + right.scale * site.rz,
        );
        mesh.setMatrixAt(n, matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      data.sample = sample;
    }
  }
  return { attach, update };
}
