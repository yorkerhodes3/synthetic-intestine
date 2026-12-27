import * as THREE from 'three';
import { layers, scene } from '../scenes/jejunum.js';
import { angle, lastStation, radiusAt, sectionAt, sectors, station, surface } from '../model/teaching.js';
import { deform, wallMeshes } from './wall.js';
import { journeyPose } from '../model/journey.js';
import { makeMaterials, makeVilli } from './tissues.js';

const vec = (p) => new THREE.Vector3(...p);
const { clamp } = THREE.MathUtils;
const up = new THREE.Vector3(0, 1, 0);

function tag(x, y, label, pick) {
  const width = label.length * 6.6 + 23;
  return `<g transform="translate(${x},${y})" ${pick != null ? `data-pick="${pick}"` : ''}>
    <rect class="tag" x="${-width / 2}" y="-13" width="${width}" height="26" rx="6"/>
    <text text-anchor="middle" y="4">${label}</text>
  </g>`;
}

function leader([x, y], endX, endY, label, pick) {
  const dx = endX - x;
  return `<path class="leader" d="M${x},${y} L${x + dx * 0.6},${endY} H${endX}"/>
    <circle class="locator" cx="${x}" cy="${y}" r="4"/>
    ${tag(endX, endY, label, pick)}`;
}

function pathData(points) {
  return `M${points.map(p => p.join(',')).join('L')}`;
}

function path(points, dashed = false) {
  const d = pathData(points);
  return `<g fill="none" stroke-linejoin="round"><path d="${d}" stroke="#ffffffbe" stroke-width="3.6"/>
    <path d="${d}" stroke="#00695e" stroke-width="1.65" ${dashed ? 'stroke-dasharray="5 4"' : ''}/></g>`;
}

function cutoutOutline(cut, at) {
  const edge = (i, j) => at(i, angle(j));
  const rims = [cut.left, cut.right].map(i =>
    Array.from({ length: cut.arc + 1 }, (_, j) => edge(i, j)));
  const across = j => Array.from({ length: cut.right - cut.left + 1 }, (_, n) => edge(cut.left + n, j));
  const d = cut.arc === sectors
    ? rims.map(pathData).join(' ')
    : pathData([...rims[0], ...across(cut.arc), ...rims[1].reverse(), ...across(0).reverse()]);
  return `<path class="cutout-outline" d="${d}"/>`;
}

export function createViewport(canvas, overlay) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!gl) throw new Error('WebGL 2 is unavailable. Use a desktop browser with graphics acceleration enabled.');
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const world = new THREE.Scene();
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 500);
  const inside = new THREE.PerspectiveCamera(76, 1, 0.1, 130);
  const materials = makeMaterials();
  const wall = new THREE.Group();
  const key = new THREE.DirectionalLight(0xfff6f0, 2.1);
  const back = new THREE.DirectionalLight(0xffe6d5, 1.95);
  const fill = new THREE.DirectionalLight(0xe0f5ff, 0.87);
  const internal = new THREE.PointLight(0xffe1c6, 0, 43, 1);
  key.position.set(-4, 7, 3.5);
  back.position.set(2, 3, -4);
  fill.position.set(1, -1, 3);
  world.add(wall, new THREE.HemisphereLight(0xfff9ed, 0xffe7de, 1.5), key, back, fill, internal);
  const innerFog = new THREE.Fog(0x501921, 7, 41);
  const tourFog = new THREE.Fog(0x36111c, 5, 32);
  let villi;
  const mouse = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  let camera = flat, width = 0, height = 0, pixelsPerMm = 1;
  let roll = 0, narrow, short, portrait;
  let lastMeshKey, lastSample;
  const axisRight = new THREE.Vector3(), axisUp = new THREE.Vector3();

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const phone = matchMedia('(pointer: coarse)').matches;
    short = phone && width >= 480 && matchMedia('(orientation: landscape) and (max-height: 520px)').matches;
    narrow = !short && matchMedia('(max-width: 650px)').matches;
    portrait = phone && narrow && height > width * 1.45;
    if (width && height) {
      renderer.setSize(width, height, false);
      overlay.setAttribute('viewBox', `0 0 ${width} ${height}`);
    }
  }

  function setCamera(state, sample, cut) {
    const { view, stage, zoom, yaw, pitch } = state;
    const lifted = stage.path === 'lift' && view === 'outside';
    const peeled = stage.path === 'peel' && view === 'outside';
    const ring = sample.rings[cut.i];
    const target = new THREE.Vector3();
    let horizontal = yaw + sample.orbit;
    let vertical = pitch;
    let high = sample.calculated ? 53 : 48, wide = 85, offset = 0;
    roll = 0;
    internal.intensity = 0;
    world.fog = null;
    world.background = null;
    camera = flat;
    camera.up.copy(up);
    if (villi) villi.group.visible = false;
    if (view === 'journey') {
      const pose = journeyPose(sample, state.travelMm, state.lens);
      camera = inside;
      camera.up.fromArray(pose.up);
      camera.position.fromArray(pose.eye);
      camera.lookAt(target.fromArray(pose.direction).add(camera.position));
      camera.rotateY(-yaw);
      camera.rotateX(pitch);
      camera.aspect = width / height;
      camera.fov = clamp((88 - 12 * pose.approach) / zoom, 34, 112);
      internal.position.copy(camera.position);
      internal.intensity = 17 - 13 * pose.approach;
      world.fog = tourFog;
      world.background = tourFog.color;
      if (state.visible.at(-1)) {
        if (!villi) {
          villi = makeVilli();
          world.add(villi.group);
        }
        villi.group.visible = true;
        villi.update(sample, pose.station);
      }
    } else if (view === 'lumen') {
      camera = inside;
      camera.up.copy(up);
      const start = sample.rings[cut.i - 20];
      camera.position.set(start.x, start.y + 0.7, 0);
      target.set(ring.x, ring.y + 0.7, 0);
      const direction = target.sub(camera.position).normalize();
      direction.applyAxisAngle(up, horizontal * 0.5).applyAxisAngle(new THREE.Vector3(0, 0, 1), pitch);
      camera.lookAt(camera.position.clone().add(direction));
      camera.aspect = width / height;
      camera.fov = clamp(90 / zoom, 42, 118);
      internal.position.copy(camera.position);
      internal.intensity = 20;
      world.fog = innerFog;
      world.background = innerFog.color;
    } else {
      if (view === 'cross') {
        horizontal = -Math.PI / 2 + yaw;
        vertical = -Math.atan2(ring.ty, ring.tx) + pitch;
        target.set(ring.x, ring.y, 0);
        high = wide = 36;
      } else if (view === 'long') {
        high = 46;
        vertical += 0.04;
        internal.position.set(0, 0, 6);
        internal.intensity = 9;
      } else {
        horizontal -= 0.69;
        const amount = Math.min(stage.step, 1);
        vertical += 0.28 - (lifted ? 0.14 * amount : 0);
        if (lifted) {
          high += 44 * amount;
          wide += 16 * amount + 59 * Math.max(0, (stage.step - 1) / 4);
          offset = 19 * amount;
        } else if (peeled) {
          high += 22 * amount;
          offset = 10 * amount;
        }
      }
      camera.position.set(
        Math.sin(horizontal) * Math.cos(vertical), Math.sin(vertical), Math.cos(horizontal) * Math.cos(vertical),
      ).multiplyScalar(165).add(target);
      camera.lookAt(target);
      if (view === 'cross') camera.rotateZ(sample.orbit);
      if (view === 'outside' && !stage.step && narrow) {
        // Fit the intact segment diagonally on a tall phone without rotating the material.
        wide = portrait ? 56 : 78;
        if (portrait) {
          high = 84;
          roll = -Math.PI / 4;
          camera.rotateZ(roll);
        }
      }
      const head = narrow ? 126 : short ? 62 : 81;
      const foot = width < 480 ? 118 : narrow && view === 'outside' && !stage.step ? 86 : 66;
      pixelsPerMm = zoom * Math.min((width - (narrow ? 26 : 70)) / wide, (height - head - foot) / high);
      const center = offset + (head - foot) / 2 / pixelsPerMm;
      flat.left = -width / 2 / pixelsPerMm;
      flat.right = -flat.left;
      flat.top = center + height / 2 / pixelsPerMm;
      flat.bottom = center - height / 2 / pixelsPerMm;
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    axisRight.setFromMatrixColumn(camera.matrixWorld, 0);
    axisUp.setFromMatrixColumn(camera.matrixWorld, 1);
  }

  function project(p) {
    const v = p.clone().project(camera);
    return [(v.x + 1) * width / 2, (1 - v.y) * height / 2];
  }

  function posePiece(mesh, sample, cut, stage) {
    const { layer } = mesh.userData;
    const c = sample.rings[cut.i], ref = new THREE.Vector3(c.x, c.y, 0);
    const spread = Math.max(0, (stage.step - 1) / (layers.length - 1));
    const amount = Math.min(1, stage.step);
    const horizontal = (layer - 2) * 29 * spread - ref.dot(axisRight) * spread;
    const vertical = 39 - ref.dot(axisUp);
    mesh.quaternion.setFromAxisAngle(up, THREE.MathUtils.degToRad(stage.turn) * amount);
    mesh.position.copy(ref).applyQuaternion(mesh.quaternion).negate().add(ref);
    mesh.position.addScaledVector(axisRight, horizontal + stage.dx * amount);
    mesh.position.addScaledVector(axisUp, (vertical + stage.dy) * amount);
  }

  function overlayFor(state, sample, cut) {
    const { view, stage } = state;
    if (view === 'journey') return '';
    const at = (i, theta, offset = 0, boundary = 0) => project(vec(surface(sample, i, theta, boundary, offset)));
    const cutaway = stage.step > 0 && view === 'outside';
    let svg = cutaway && state.outlineVisible ? cutoutOutline(cut, at) : '';
    if (!state.labels) return svg;
    const limits = (v, min, max) => clamp(v, min, Math.max(min, max));
    const tagX = x => limits(x, 80, width - 80);
    const firstTag = narrow ? 132 : short ? 74 : width < 750 ? 84 : 102;
    const lastTag = height - (width < 480 ? 132 : cutaway ? 104 : 82);
    const tagY = y => limits(y, firstTag, lastTag);
    const fold = scene.folds.find(f => f.id === state.fold);
    if (view === 'lumen') {
      const y = width < 480 ? height - (stage.step ? 151 : 126) : height - (stage.step && width < 805 ? 112 : 79);
      return tag(width / 2, y, `${fold.name} · looking distal`);
    }
    if (view === 'cross') {
      const top = tagY(height * 0.24), bottom = tagY(height * 0.74);
      const labels = layers.map(({ name }, i) => {
        if (!state.visible[i]) return '';
        const a = 0.15 + i * 0.46;
        const pos = at(cut.i, a, -(radiusAt(cut.i, a, i) - radiusAt(cut.i, a, i + 1)) / 2, i);
        const x = width < 640 ? width - 30 : tagX(width * 0.855);
        const y = top + (bottom - top) * i / (layers.length - 1);
        return leader(pos, x, y, width < 640 ? `0${i + 1}` : name, i);
      });
      return labels.join('');
    }

    if (cutaway) {
      const pieces = wall.children.filter(m => m.userData.piece);
      if (stage.path === 'lift' && stage.step <= 1) {
        const center = pieces[0]?.geometry.boundingSphere.center;
        if (center) {
          const pos = project(center.clone().applyMatrix4(pieces[0].matrixWorld));
          svg += leader(pos, tagX(pos[0] + width * 0.2), tagY(pos[1] - 23), stage.shape === 'ring' ? 'Transverse ring' : 'Wall window');
        }
      } else {
        const peelTop = tagY(height * 0.22);
        const peelGap = Math.min(38, (lastTag - peelTop) / (layers.length - 2));
        for (const mesh of pieces) {
          const i = mesh.userData.layer;
          const pos = mesh.geometry.getAttribute('position');
          const idx = (cut.right - cut.left + 1) * (stage.path === 'peel' ? 27 : 8) + cut.i - cut.left;
          const pt = project(new THREE.Vector3().fromBufferAttribute(pos, idx).applyMatrix4(mesh.matrixWorld));
          if (stage.path === 'lift') {
            const home = at(cut.i, angle(8), 0, i);
            svg += `<line x1="${pt[0]}" y1="${pt[1]}" x2="${home[0]}" y2="${home[1]}" stroke="#53726c" stroke-width="1" stroke-dasharray="3 5" opacity=".62"/>`;
            const x = width * (0.10 + i * 0.20);
            svg += leader(pt, x, tagY(84), width < 760 ? `0${i + 1}` : layers[i].name, i);
          } else {
            const x = pt[0] > width * 0.6 ? width * 0.14 : width * 0.84;
            svg += leader(pt, tagX(x), peelTop + i * peelGap, width < 580 ? `0${i + 1}` : layers[i].name, i);
          }
        }
      }
      return svg;
    }

    const isLong = view === 'long';
    if (isLong) {
      svg += path([at(cut.i, 0), at(cut.i, Math.PI)], true);
    } else {
      const r = sample.rings[cut.i];
      const dir = camera.position.clone().normalize();
      const theta = Math.atan2(dir.z, -r.ty * dir.x + r.tx * dir.y);
      svg += path(Array.from({length: 45}, (_, k) => at(cut.i, theta + (k / 44 - 0.5) * Math.PI, 0.15)), true);
    }
    const anchor = at(cut.i, isLong ? 0 : 0.82, 0.2);
    svg += leader(anchor, tagX(anchor[0] - 70), tagY(anchor[1] - Math.min(88, height * 0.14)), fold.name);
    const mesentery = at(station(11), isLong ? Math.PI : 2.75, 0.1);
    if (width >= 480 && state.visible[0]) svg += leader(mesentery, tagX(mesentery[0] + 117), tagY(mesentery[1] + 45), 'Mesenteric border');
    const half = scene.landmarkSpan / (2 * scene.step);
    const ab = [cut.i - half, cut.i + half].map(i => at(i, isLong ? Math.PI : 1.66, 0.18));
    svg += path(ab);
    ab.forEach(([x, y], i) => {
      svg += `<circle class="locator" cx="${x}" cy="${y}" r="10"/><text class="code" x="${x}" y="${y + 3.5}" text-anchor="middle">${i ? 'B' : 'A'}</text>`;
    });
    if (view === 'outside' && state.visible[0]) {
      for (const other of scene.folds) {
        if (other === fold) continue;
        const [x, y] = at(station(other.position), 0.82, 0.2);
        svg += `<g data-fold="${other.id}" transform="translate(${x},${y})"><title>Track ${other.name}</title>
          <circle r="11" fill="transparent"/><circle r="4.5" class="locator soft"/></g>`;
      }
    }
    return svg;
  }

  function draw(state, sample) {
    if (!width || !height) return;
    const { view, fold, stage, visible, focus } = state;
    const cut = sectionAt(fold, stage.shape);
    const meshKey = [view, fold, stage.path, stage.shape, stage.path === 'peel' && Math.ceil(stage.step), sample.calculated, ...visible].join(':');
    if (lastMeshKey !== meshKey) {
      const parts = wallMeshes(materials, fold, view, stage, visible, !sample.calculated);
      for (const mesh of wall.children) mesh.geometry.dispose();
      wall.clear();
      wall.add(...parts);
      lastMeshKey = meshKey;
      lastSample = null;
    }
    setCamera(state, sample, cut);
    materials.forEach((mat, i) => mat.emissive.setHex(i !== focus ? 0 : (stage.step || view === 'cross') ? 0x452a15 : 0x1e1007));
    for (const mesh of wall.children) {
      if (lastSample !== sample || mesh.userData.hinge) deform(mesh, sample, stage.step);
      if (mesh.userData.lifted) posePiece(mesh, sample, cut, stage);
    }
    lastSample = sample;
    renderer.render(world, camera);
    overlay.innerHTML = overlayFor(state, sample, cut);
    overlay.querySelector(`[data-pick="${focus}"]`)?.classList.add('highlight');
    const start = sample.rings[0], end = sample.rings[lastStation];
    const [x0, y0] = project(new THREE.Vector3(start.x, start.y, 0));
    const [x1, y1] = project(new THREE.Vector3(end.x, end.y, 0));
    return { pixelsPerMm, width, roll, perspective: camera === inside, direction: Math.atan2(y1 - y0, x1 - x0) };
  }

  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    mouse.set((event.clientX - rect.left) / width * 2 - 1, 1 - (event.clientY - rect.top) / height * 2);
    raycaster.setFromCamera(mouse, camera);
    return raycaster.intersectObjects(wall.children, false)[0]?.object.userData;
  }
  return { draw, pick, resize };
}
