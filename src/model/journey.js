import { angle, lastStation, radiusAt, sectors, station } from './teaching.js';
import { layers, scene } from '../scenes/jejunum.js';

// Leave room at both ends for a forward view. Distances refer to the undeformed axis.
export const route = { start: -32, length: 60, duration: 24 };
export const stops = scene.folds.map(fold => ({ ...fold, distance: fold.position - route.start }));

let bore;
function minimumBore() {
  if (bore == null) {
    bore = Infinity;
    for (let i = 0; i <= lastStation; i++) {
      for (let j = 0; j < sectors; j++) bore = Math.min(bore, radiusAt(i, angle(j), layers.length));
    }
  }
  return bore;
}

export function journeyPose(sample, distance, lens) {
  if (!Number.isFinite(distance) || distance < 0 || distance > route.length) throw new Error('Outside the camera route');
  const s = station(route.start + distance);
  const i = Math.floor(s), f = s - i;
  const a = sample.rings[i], b = sample.rings[i + 1];
  const mix = key => a[key] + f * (b[key] - a[key]);
  const tilt = Math.atan2(mix('ty'), mix('tx'));
  const tx = Math.cos(tilt), ty = Math.sin(tilt);
  let approach;
  if (lens === 'center') approach = 0;
  else if (lens === 'wall') approach = 1;
  else if (lens === 'guided') {
    // Alternate axial vistas and slow glances toward the upper lining, above the illustrative pool.
    approach = Math.sin(Math.PI * distance / 20) ** 4 * 0.87;
  } else throw new Error(`Unknown fly-through lens: ${lens}`);
  const azimuth = 1.12 * Math.sin(0.158 * distance + 0.3);
  const u = Math.cos(azimuth), v = Math.sin(azimuth);
  const radius = minimumBore() * mix('scale') * 0.62 * approach;
  const forward = Math.cos(1.18 * approach), toward = Math.sin(1.18 * approach);
  // Finish facing back through the segment rather than staring out of its cut end.
  const t = lens === 'guided' ? Math.max(0, 1 - (route.length - distance) / 8) : 0;
  const turn = Math.PI * t * t * (3 - 2 * t);
  const along = forward * Math.cos(turn) - v * toward * Math.sin(turn);
  const across = forward * Math.sin(turn) + v * toward * Math.cos(turn);
  return {
    eye: [mix('x') - ty * u * radius, mix('y') + tx * u * radius, v * radius],
    direction: [tx * along - ty * u * toward, ty * along + tx * u * toward, across],
    up: [-ty, tx, 0], approach, station: s,
  };
}
