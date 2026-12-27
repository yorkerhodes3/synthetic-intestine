import * as THREE from 'three';
import { layers, scene } from '../scenes/jejunum.js';
import { angle, lastStation, radiusAt, sectionAt, sectors, station, surface } from '../model/teaching.js';
import { deform, wallMeshes } from './wall.js';
import { journeyPose, route } from '../model/journey.js';
import { makeMaterials, makeVilli } from './tissues.js';

const vec = (p) => new THREE.Vector3(...p);
const { clamp } = THREE.MathUtils;
const up = new THREE.Vector3(0, 1, 0);

export function cameraSection({ view, inspection, stage, visible }) {
  const source = view === 'lumen' && inspection.active ? inspection.overview : view;
  const lengthwise = source === 'long';
  let opening = lengthwise ? 'Lengthwise cut' : '';
  const uncovered = stage.path === 'peel' && !visible.slice(Math.ceil(stage.step)).some(Boolean);
  if (stage.path === 'lift' || uncovered) {
    const gap = stage.shape === 'ring' ? 'Ring gap' : 'Window open';
    opening = lengthwise ? `Lengthwise + ${stage.shape}` : gap;
  }
  return { view: lengthwise ? 'long' : 'lumen', opening };
}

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

export function createViewport(canvas, overlay, preview) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!gl) throw new Error('WebGL 2 is unavailable. Use a desktop browser with graphics acceleration enabled.');
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const world = new THREE.Scene();
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 500);
  const inside = new THREE.PerspectiveCamera(76, 1, 0.1, 130);
  const materials = makeMaterials();
  const wall = new THREE.Group();
  const lensWall = new THREE.Group();
  const villi = makeVilli();
  const key = new THREE.DirectionalLight(0xfff6f0, 2.1);
  const back = new THREE.DirectionalLight(0xffe6d5, 1.95);
  const fill = new THREE.DirectionalLight(0xe0f5ff, 0.87);
  const internal = new THREE.PointLight(0xffe1c6, 0, 43, 1);
  key.position.set(-4, 7, 3.5);
  back.position.set(2, 3, -4);
  fill.position.set(1, -1, 3);
  world.add(wall, lensWall, new THREE.HemisphereLight(0xfff9ed, 0xffe7de, 1.5), key, back, fill, internal);
  const innerFog = new THREE.Fog(0x501921, 7, 41);
  const tourFog = new THREE.Fog(0x36111c, 5, 32);
  const mouse = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  let camera = flat, width = 0, height = 0, pixelsPerMm = 1;
  let roll = 0, narrow, short, portrait;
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

  function previewBounds() {
    const box = preview.getBoundingClientRect(), origin = canvas.getBoundingClientRect();
    return {
      x: Math.round(box.left - origin.left), y: Math.round(box.top - origin.top),
      width: Math.round(box.width), height: Math.round(box.height),
    };
  }

  function setLens(sample, inspection, aspect, section) {
    const pose = journeyPose(sample, inspection.distance, inspection.lens);
    // The lengthwise cut keeps z <= 0. Aim automated passes at the remaining
    // half instead of empty space; manual yaw and pitch still apply afterward.
    const direction = vec(pose.direction);
    if (section.view === 'long') direction.z = -Math.abs(direction.z);
    inside.up.fromArray(pose.up);
    inside.position.fromArray(pose.eye);
    inside.lookAt(direction.add(inside.position));
    inside.rotateY(-inspection.yaw);
    inside.rotateX(inspection.pitch);
    inside.aspect = aspect;
    inside.fov = clamp((88 - 12 * pose.approach) / inspection.zoom, 34, 112);
    inside.updateProjectionMatrix();
    inside.updateMatrixWorld();
    return pose;
  }

  function illuminateLens(pose) {
    internal.position.copy(inside.position);
    internal.intensity = 17 - 13 * pose.approach;
    world.fog = tourFog;
    world.background = tourFog.color;
  }

  function setCamera(state, sample, cut, pose, plotWidth, dockHeight) {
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
    if (view === 'lumen' && pose) {
      camera = inside;
      illuminateLens(pose);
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
      const foot = dockHeight || (width < 480 ? 118 : narrow && view === 'outside' && !stage.step ? 86 : 66);
      pixelsPerMm = zoom * Math.min((plotWidth - (narrow || pose ? 26 : 70)) / wide, Math.max(60, height - head - foot) / high);
      const center = offset + (head - foot) / 2 / pixelsPerMm;
      flat.left = -plotWidth / 2 / pixelsPerMm;
      flat.right = flat.left + width / pixelsPerMm;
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

  function overlayFor(state, sample, cut, width, dockHeight) {
    const { view, stage } = state;
    if (view === 'lumen' && state.inspection.active) return '';
    const at = (i, theta, offset = 0, boundary = 0) => project(vec(surface(sample, i, theta, boundary, offset)));
    const cutaway = stage.step > 0 && view === 'outside';
    let svg = cutaway && state.outlineVisible ? cutoutOutline(cut, at) : '';
    if (!state.labels) return svg;
    const limits = (v, min, max) => clamp(v, min, Math.max(min, max));
    const tagX = x => limits(x, 80, width - 80);
    const firstTag = narrow ? 132 : short ? 74 : width < 750 ? 84 : 102;
    const lastTag = height - (dockHeight ? dockHeight + 15 : width < 480 ? 132 : cutaway ? 104 : 82);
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

  function cameraGuide(state, pose, cut, opening) {
    const [x, y] = project(inside.position);
    const depth = 7;
    const pointAt = (u, v) => project(new THREE.Vector3(u, v, -depth).applyMatrix4(inside.matrixWorld));
    const [aimX, aimY] = pointAt(0, 0);
    const rotation = Math.atan2(aimY - y, aimX - x) * 180 / Math.PI;
    let svg = '';
    if (state.inspection.cone) {
      const h = depth * Math.tan(THREE.MathUtils.degToRad(inside.fov) / 2), w = h * inside.aspect;
      const corners = [pointAt(-w, h), pointAt(w, h), pointAt(w, -h), pointAt(-w, -h)];
      svg = '<g class="camera-cone">' + corners.map((p, i) =>
        `<path d="M${x},${y} L${p} L${corners[(i + 1) % 4]} Z"/>`).join('') + '</g>';
    }
    const offset = (pose.station - cut.i) * scene.step;
    const cross = state.view === 'cross', projected = cross && Math.abs(offset) >= 0.05;
    const title = projected ? `${Math.abs(offset).toFixed(1)} mm ${offset < 0 ? 'proximal' : 'distal'} to slice`
      : cross ? 'Camera at slice' : 'Drag the camera along the lumen';
    svg += `<g class="camera-marker${projected ? ' projected' : ''}" ${cross ? '' : 'data-camera=""'}
      transform="translate(${x} ${y})"><title>${title}</title>
      <circle r="17" fill="transparent"/>
      <g transform="rotate(${rotation})">
        <path d="M7 -6 L19 0 L7 6 Z" fill="#083735" stroke="white" stroke-width="1.6"/>
        <circle class="lens" r="10"/><circle r="4.5" fill="#a3f5e5" stroke="#082e30"/>
      </g></g>`;
    const note = preview.querySelector('#lining-note');
    const lining = state.visible.at(-1) ? opening || 'Intact lining' : 'Mucosa hidden';
    const caption = cross ? title : `Live · ${lining}`;
    if (note.textContent !== caption) note.textContent = caption;
    return svg;
  }

  function distanceAt(event, sample, inspection) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    let closest = Infinity, distance = inspection.distance;
    for (let n = 0; n <= route.length * 10; n++) {
      const eye = journeyPose(sample, n / 10, inspection.lens).eye;
      const [u, v] = project(vec(eye));
      const squared = (x - u) ** 2 + (y - v) ** 2;
      if (squared < closest) {
        closest = squared;
        distance = n / 10;
      }
    }
    return distance;
  }

  function prepare(group, state, sample, cut, cameraStation, inset = false) {
    const { view, fold, stage, visible } = state;
    const meshKey = [view, fold, stage.path, stage.shape, stage.path === 'peel' && Math.ceil(stage.step), sample.calculated, ...visible].join(':');
    if (group.userData.key !== meshKey) {
      const parts = wallMeshes(materials, fold, view, stage, visible, !sample.calculated);
      for (const mesh of group.children) {
        for (const instances of mesh.children) instances.dispose();
        mesh.geometry.dispose();
      }
      group.clear();
      for (const mesh of parts) {
        if (mesh.userData.lining) villi.attach(mesh);
        group.add(mesh);
      }
      group.userData = { key: meshKey };
    }
    for (const mesh of group.children) {
      if (group.userData.sample !== sample || mesh.userData.hinge) deform(mesh, sample, stage.step);
      if (mesh.userData.lifted) posePiece(mesh, sample, cut, stage);
      if (mesh.userData.lining) villi.update(mesh, sample, pixelsPerMm, cameraStation, inset);
    }
    group.userData.sample = sample;
  }

  function draw(state, sample) {
    if (!width || !height) return;
    const { view, fold, stage, focus, inspection } = state;
    const cut = sectionAt(fold, stage.shape);
    const lens = cameraSection(state);
    const inset = inspection.active && view !== 'lumen' ? previewBounds() : null;
    const beside = inset && inset.x > width * 0.4;
    const plotWidth = beside ? inset.x - 8 : width;
    const dockHeight = inset && !beside ? height - inset.y + 8 : 0;
    // The preview is a second viewport on this canvas. Keep overview leaders
    // and the projected camera guide out of its image, even at maximum zoom.
    overlay.style.clipPath = inset ? `inset(0 ${width - plotWidth}px ${dockHeight}px 0)` : '';
    const pose = inspection.active ? setLens(sample, inspection, inset ? inset.width / inset.height : width / height, lens) : null;
    setCamera(state, sample, cut, pose, plotWidth, dockHeight);
    materials.forEach((mat, i) => mat.emissive.setHex(i !== focus ? 0 : (stage.step || view === 'cross') ? 0x452a15 : 0x1e1007));
    const through = view === 'lumen';
    if (through && lens.opening) world.background = null;
    const geometry = through ? { ...state, view: lens.view } : state;
    prepare(wall, geometry, sample, cut, through ? pose?.station ?? cut.i - 20 : null);
    wall.visible = true;
    lensWall.visible = false;
    renderer.render(world, camera);
    if (inset) {
      // Reuse the visible wall unless the overview is a single slice or
      // includes display-only pieces that do not belong in the lens.
      const separate = view === 'cross' || (view === 'outside' && stage.path !== 'intact');
      wall.visible = !separate;
      lensWall.visible = separate;
      if (separate) prepare(lensWall, { ...state, view: lens.view }, sample, cut, pose.station, true);
      else prepare(wall, state, sample, cut, pose.station, true);
      illuminateLens(pose);
      if (lens.opening) world.background = null;
      const y = height - inset.y - inset.height;
      renderer.setViewport(inset.x, y, inset.width, inset.height);
      renderer.setScissor(inset.x, y, inset.width, inset.height);
      renderer.setScissorTest(true);
      renderer.render(world, inside);
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, width, height);
      wall.visible = true;
      lensWall.visible = false;
    }
    overlay.innerHTML = overlayFor(state, sample, cut, plotWidth, dockHeight)
      + (inset ? cameraGuide(state, pose, cut, lens.opening) : '');
    overlay.querySelector(`[data-pick="${focus}"]`)?.classList.add('highlight');
    const start = sample.rings[0], end = sample.rings[lastStation];
    const [x0, y0] = project(new THREE.Vector3(start.x, start.y, 0));
    const [x1, y1] = project(new THREE.Vector3(end.x, end.y, 0));
    return { pixelsPerMm, width, roll, perspective: camera === inside, opening: lens.opening, direction: Math.atan2(y1 - y0, x1 - x0) };
  }

  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    mouse.set((event.clientX - rect.left) / width * 2 - 1, 1 - (event.clientY - rect.top) / height * 2);
    raycaster.setFromCamera(mouse, camera);
    return raycaster.intersectObjects(wall.children, false)[0]?.object.userData;
  }
  return { draw, pick, resize, distanceAt };
}
