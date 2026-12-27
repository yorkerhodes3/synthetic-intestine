// T-069: offline comparison of two readings of one teaching slide with the intact M1 model.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { angle, position, radiusAt, replayFor, sectors, station, surface } from '../src/model/teaching.js';
import { checkScene, layers, scene } from '../src/scenes/jejunum.js';

// First and last points are the crests. Measure normally to their chord, not along a screen axis.
export function measureSection(points, mmPerUnit) {
  assert.ok(Number.isFinite(mmPerUnit) && mmPerUnit > 0, 'Missing or invalid scale');
  assert.ok(points.length >= 3 && points.every(p => p.length === 2 && p.every(Number.isFinite)),
    'Expected two planar crests and at least one intervening point');
  const a = points[0], c = points.at(-1);
  const dx = c[0] - a[0], dy = c[1] - a[1];
  const span = Math.hypot(dx, dy);
  assert.ok(span > 0, 'Expected distinct crests');
  const drops = points.slice(1, -1).map(([x, y]) => {
    const bx = x - a[0], by = y - a[1];
    const along = (bx * dx + by * dy) / span;
    assert.ok(along > 0 && along < span, 'The trough must project between the crests');
    return (dx * by - dy * bx) / span;
  });
  assert.ok(drops.every(d => d >= 0) || drops.every(d => d <= 0), 'The section crosses its crest line');
  const distances = drops.map(Math.abs);
  const relief = Math.max(...distances);
  const trough = distances.indexOf(relief);
  assert.ok(relief > 0 && trough === distances.lastIndexOf(relief), 'No unique trough');
  return { spanMm: span * mmPerUnit, reliefMm: relief * mmPerUnit, troughIndex: trough + 1 };
}

function compareSlide() {
  const fieldPx = [1046, 1468], rulerMm = 1;
  const readings = [
    { zoom: '5.000', barPx: 394, points: [[315, 370], [460, 980], [805, 395]] },
    { zoom: '3.600', barPx: 284, points: [[360, 480], [480, 900], [730, 490]] },
  ];
  return {
    source: 'Histology Guide MHS 248', viewerCenter: [17634, 5357], fieldPx, rulerMm,
    readings: readings.map(r => {
      assert.ok(Number.isFinite(r.barPx) && r.barPx > 0 && r.barPx <= fieldPx[0], 'Invalid ruler length');
      assert.ok(r.points.every(([x, y]) => x >= 0 && x < fieldPx[0] && y >= 0 && y < fieldPx[1]),
        'Slide landmark outside the measured field');
      return { ...r, ...measureSection(r.points, rulerMm / r.barPx) };
    }),
    limitation: 'Approximate landmarks in one section, not registered to the synthetic model.',
  };
}

const halfPitch = scene.foldPitch / (2 * scene.step);
const lining = layers.findIndex(layer => layer.id === 'mucosa');
const gap = (i, theta, layer) => radiusAt(i, theta, layer) - radiusAt(i, theta, layer + 1);

function profile(center, theta) {
  const indices = Array.from({ length: 2 * halfPitch + 1 }, (_, k) => center - halfPitch + k);
  const widths = indices.map(i => gap(i, theta, lining - 1));
  const peak = Math.max(...widths);
  assert.equal(widths.indexOf(peak), widths.lastIndexOf(peak), `Ambiguous crest near station ${center}`);
  const crest = indices[widths.indexOf(peak)];
  const trough = indices[widths.indexOf(Math.min(...widths))];
  assert.ok(gap(crest, theta, lining) > gap(trough, theta, lining), 'Missing mucosal ridge');
  for (let k = 0; k < lining - 1; k++) {
    assert.ok(Math.abs(gap(crest, theta, k) - gap(trough, theta, k)) < 1e-8,
      `${layers[k].name} follows the ridge at station ${center}`);
  }
  return crest;
}

function compareModel() {
  checkScene(scene);
  assert.ok(Number.isInteger(halfPitch), 'This comparison needs a whole number of stations per half pitch');
  assert.equal(layers[lining - 1]?.id, 'submucosa', 'Expected the submucosa-mucosa interface');
  const counts = scene.folds.map(fold => {
    const center = station(fold.position);
    const offsets = Array.from({ length: sectors }, (_, j) => position(profile(center, angle(j))) - fold.position);
    return {
      fold: fold.id, before: offsets.filter(x => x < 0).length,
      atStation: offsets.filter(x => x === 0).length, after: offsets.filter(x => x > 0).length,
      minOffsetMm: Math.min(...offsets), maxOffsetMm: Math.max(...offsets),
    };
  });

  const reference = scene.folds.find(fold => fold.id === 'F03');
  assert.ok(reference, 'Missing reference fold F03');
  const right = station(reference.position);
  const left = right - 2 * halfPitch;
  assert.equal(profile(left, 0), left, 'Preceding crest has moved');
  assert.equal(profile(right, 0), right, 'F03 crest has moved');
  const sample = replayFor('combined').samples[0];
  const section = Array.from({ length: right - left + 1 }, (_, k) => {
    const [x, y, z] = surface(sample, left + k, 0, lining);
    assert.equal(z, 0, 'Comparison requires the z = 0 plane');
    return [x, y];
  });
  const { spanMm, reliefMm, troughIndex } = measureSection(section, 1);
  // A curved wall need not have its thinnest core at the deepest point in the section.
  const widths = section.map((_, k) => gap(left + k, 0, lining - 1));
  const thin = widths.indexOf(Math.min(...widths));
  const atMinimum = measureSection([section[0], section[thin], section.at(-1)], 1);

  return {
    scene: scene.id, version: scene.version, fold: reference.id, sample: sample.frame, angleRad: 0,
    stationsMm: [left, left + troughIndex, right].map(position), spanMm, reliefMm,
    atMinimumCoreWidth: { stationMm: position(left + thin), reliefMm: atMinimum.reliefMm },
    profiles: counts.length * sectors,
    offStation: counts.reduce((total, c) => total + sectors - c.atStation, 0),
    counts,
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify({ slide: compareSlide(), model: compareModel() }, null, 2));
}
