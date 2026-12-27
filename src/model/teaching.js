import { layers, replays, scene } from '../scenes/jejunum.js';

export const lastFrame = scene.duration * scene.fps;
export const lastStation = scene.length / scene.step;
export const sectors = 80;
export const station = x => (x + scene.length / 2) / scene.step;
export const position = i => (i - lastStation / 2) * scene.step;
export const angle = j => (j / sectors - 1 / 16) * 2 * Math.PI;

const depths = [0];
for (const thickness of scene.thicknesses) depths.push(depths.at(-1) + thickness);

// Material coordinates never depend on the camera, playback speed or teardown.
export function radiusAt(i, theta, boundary = 0) {
  const x = position(i);
  const outer = scene.radius + 0.55 * Math.cos(x * 0.27) + 0.24 * Math.sin(x * 0.49 + theta * 2)
    + 0.21 * Math.cos(3 * theta + x * 0.16) + 0.16 * Math.cos(6 * theta - x * 0.08);
  if (boundary < 4) return outer - depths[boundary];
  // Only the mucosa and submucosa enter a plica. The main muscle coat stays below it.
  const phase = x * 2 * Math.PI / scene.foldPitch + 0.42 * Math.sin(theta * 3 + x * 0.23) + 0.24 * Math.cos(theta + x * 0.17);
  const ridge = ((1 + Math.cos(phase)) / 2) ** 2 * (0.82 + 0.13 * Math.cos(theta * 2 - x * 0.37));
  return outer - depths[boundary] - ridge * scene.foldHeight * (boundary === 4 ? 0.84 : 1);
}

const reference = [];
for (let i = 0; i <= lastStation; i++) {
  const x = position(i);
  const tilt = 0.145 + 0.28 * Math.cos(0.094 * x - 0.18);
  const tx = Math.cos(tilt), ty = Math.sin(tilt);
  const prev = reference.at(-1);
  reference.push({ tx, ty, x: (prev?.x ?? 0) + scene.step * tx, y: (prev?.y ?? 0) + scene.step * ty });
}
const center = reference[lastStation / 2];
const origin = { x: center.x, y: center.y };
for (const r of reference) {
  r.x -= origin.x;
  r.y -= origin.y;
}

// A compact traveling pulse starts and finishes outside the segment. Integrate
// the changed tangents so bending alone cannot shorten the measured axis.
function undulation(replay, t) {
  const halfWidth = 15;
  const peak = (t - 0.5) * (scene.length + 2 * halfWidth);
  let x = 0, y = 0;
  const rings = reference.map((ring, i) => {
    const d = (position(i) - peak) / halfWidth;
    const pulse = Math.abs(d) < 1 ? (1 + Math.cos(Math.PI * d)) / 2 : 0;
    const turn = 0.16 * pulse;
    const tx = ring.tx * Math.cos(turn) - ring.ty * Math.sin(turn);
    const ty = ring.ty * Math.cos(turn) + ring.tx * Math.sin(turn);
    const step = scene.step * (1 - replay.axial * pulse);
    if (i) { x += step * tx; y += step * ty; }
    return { x, y, tx, ty, scale: 1 - replay.radial * pulse };
  });
  const { x: cx, y: cy } = rings[lastStation / 2];
  for (const ring of rings) { ring.x -= cx; ring.y -= cy; }
  return rings;
}

function sampleAt(caseId, frame) {
  const replay = replays[caseId];
  const t = frame / lastFrame;
  if (caseId === 'wave') return { frame, time: frame / scene.fps, orbit: 0, rings: undulation(replay, t) };
  const pulse = Math.sin(Math.PI * t) ** 2;
  const axialScale = 1 - replay.axial * pulse;
  const rings = reference.map(({ x, y, tx, ty }, i) => {
    const phase = t + Math.sin(Math.PI * t) * position(i) / (scene.length * 2.6);
    const scale = 1 - replay.radial * Math.sin(Math.PI * phase) ** 2;
    return { x: x * axialScale, y: y * axialScale, tx, ty, scale };
  });
  return { frame, time: frame / scene.fps, orbit: caseId === 'camera' ? pulse * 0.82 : 0, rings };
}

// The same basis positions surface vertices, leaders and measurement landmarks.
export function point(ring, y, z) {
  return [ring.x - ring.ty * y * ring.scale, ring.y + ring.tx * y * ring.scale, z * ring.scale];
}

function ringPoint(ring, i, theta, boundary = 0, offset = 0) {
  const r = radiusAt(i, theta, boundary) + offset;
  return point(ring, r * Math.cos(theta), r * Math.sin(theta));
}

export function surface(sample, i, theta, boundary, offset) {
  return ringPoint(sample.rings[i], i, theta, boundary, offset);
}

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

export function dimensions(sample, index) {
  // Measure about the ring center so axial translation cannot introduce spurious narrowing.
  const ring = { ...sample.rings[index], x: 0, y: 0 };
  let circumference = 0;
  let prev = ringPoint(ring, index, angle(0));
  for (let i = 1; i <= sectors; i++) {
    const next = ringPoint(ring, index, angle(i));
    circumference += distance(prev, next);
    prev = next;
  }
  const half = scene.landmarkSpan / (2 * scene.step);
  let span = 0;
  for (let i = index - half; i < index + half; i++) {
    const a = sample.rings[i], b = sample.rings[i + 1];
    span += Math.hypot(a.x - b.x, a.y - b.y);
  }
  return { circumference, span };
}

const runs = new Map();
export function replayFor(id) {
  if (!Object.hasOwn(replays, id)) throw new Error(`Unknown teaching replay: ${id}`);
  if (!runs.has(id)) {
    const samples = Array.from({ length: lastFrame + 1 }, (_, i) => sampleAt(id, i));
    const traces = new Map();
    for (const fold of scene.folds) {
      const index = station(fold.position);
      const baseline = dimensions(samples[0], index);
      traces.set(fold.id, samples.map(sample => {
        const { circumference, span } = dimensions(sample, index);
        return {
          circumference, span,
          narrowing: 100 * (1 - circumference / baseline.circumference),
          shortening: Math.abs(span - baseline.span) < 1e-12 ? 0 : 100 * (1 - span / baseline.span),
        };
      }));
    }
    runs.set(id, { id, samples, traces });
  }
  return runs.get(id);
}

export function sectionAt(foldId, shape) {
  const fold = scene.folds.find(f => f.id === foldId);
  if (!fold) throw new Error('Select a fold before taking the wall apart.');
  if (!['window', 'ring'].includes(shape)) throw new Error('This cutout is not available. Choose a window or ring.');
  const i = station(fold.position);
  const half = (shape === 'window' ? scene.windowWidth : scene.ringWidth) / (2 * scene.step);
  if (i - half <= 0 || i + half >= lastStation) throw new Error('Not enough tissue on both sides. Choose another fold.');
  return { i, left: i - half, right: i + half, arc: shape === 'window' ? 30 : sectors };
}

export function intactView() {
  return { path: 'intact', step: 0, shape: 'window', dx: 0, dy: 0, turn: 0 };
}

export function changeStage(view, path, level, shape = view.shape) {
  const max = path === 'peel' ? layers.length - 1 : layers.length;
  if (!Number.isInteger(level) || level > max || level < 0 || !['peel', 'lift'].includes(path)) {
    throw new Error('Unsupported teardown stage. Reassemble to return to the intact view.');
  }
  if (!level) return intactView();
  if (path === 'peel') return { ...intactView(), path, step: level };
  return { ...view, path, step: level, shape };
}
