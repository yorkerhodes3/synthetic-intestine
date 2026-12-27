import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cellAt, displaySample, segment, segmentPair, solveSegment } from '../src/model/segment.js';
import { landmarkStretch } from '../src/model/ring.js';
import { lastFrame } from '../src/model/teaching.js';
import { scene } from '../src/scenes/jejunum.js';

const base = segment.inputs;
const active = { ...base, circular: true, longitudinal: true };
const peak = lastFrame / 2;
const coupled = solveSegment(active);
const center = sample => cellAt(sample, 'F03');
const close = (a, b) => assert.ok(Math.abs(a - b) <= 1e-8, `${a} differs from ${b}`);

test('the undriven segment does not drift and the passive pair recovers the analytic reference', () => {
  const rest = solveSegment({ ...base, insidePressurePa: base.outsidePressurePa });
  assert.equal(rest.samples.length, lastFrame + 1);
  for (const sample of rest.samples) assert.deepEqual(sample.cells, rest.samples[0].cells);
  const pair = segmentPair(base, { ...base, hoopStiffnessNPerM: 20 });
  assert.equal(pair.failure, null);
  assert.deepEqual(pair.baseline.samples[0], pair.comparison.samples[0]);
  close(center(pair.baseline.samples[peak]).hoopStretch, 10 / 9);
  close(center(pair.comparison.samples[peak]).hoopStretch, 20 / 19);
  assert.throws(() => segmentPair(base, { ...base, hoopStiffnessNPerM: 20, longitudinal: true }),
    /Changed inputs: hoopStiffnessNPerM, longitudinal/);
});

test('circular and longitudinal actuation are independent of each other and distinct from stretch', () => {
  const around = solveSegment({ ...base, circular: true, initialFill: 0 }).samples[peak];
  const along = solveSegment({ ...base, longitudinal: true, initialFill: 0 }).samples[peak];
  assert.equal(around.longitudinalNPerM, 0);
  assert.equal(around.axialStretch, 1);
  assert.equal(center(along).circularNPerM, 0);
  assert.ok(along.axialStretch < 1);
  close(along.axialTensionNPerM, along.longitudinalNPerM + segment.axialStiffnessNPerM * (along.axialStretch - 1));
  const free = solveSegment({ ...base, longitudinal: true, restraintNPerM: 0 }).samples[peak];
  assert.ok(free.axialStretch < along.axialStretch);
  assert.equal(free.axialTensionNPerM, 0);
  close(center(along).hoopStretch, 10 / 9);
  assert.ok(center(around).hoopStretch < cellAt(around, 'F01').hoopStretch);
  close(center(around).tensionNPerM, center(around).circularNPerM
    + base.hoopStiffnessNPerM * (center(around).hoopStretch - 1));
});

test('liquid displacement raises local pressure, feeds back on shape and conserves sealed volume', () => {
  const dry = solveSegment({ ...active, initialFill: 0 });
  assert.equal(coupled.failure, null);
  assert.equal(dry.samples.length, lastFrame + 1);
  const now = coupled.samples[peak], wetCenter = center(now), dryCenter = center(dry.samples[peak]);
  assert.equal(dryCenter.contents, 'dry');
  assert.equal(dryCenter.pressurePa, now.drivePa);
  assert.ok(wetCenter.pressurePa > now.drivePa && wetCenter.radiusM > dryCenter.radiusM);
  assert.ok(wetCenter.liquidMl < center(coupled.samples[0]).liquidMl);
  const end = coupled.samples.at(-1);
  assert.ok(cellAt(end, 'F01').liquidMl > cellAt(coupled.samples[0], 'F01').liquidMl);
  for (const sample of coupled.samples) {
    assert.equal(dry.samples[sample.frame].totalMl, 0);
    let liquid = 0;
    for (const [i, cell] of sample.cells.entries()) {
      const width = i === 0 || i === sample.cells.length - 1 ? coupled.dx / 2 : coupled.dx;
      close(cell.liquidMl + cell.freeMl, Math.PI * cell.radiusM ** 2 * width * sample.axialStretch * 1e6);
      assert.ok(cell.freeMl >= 0 && cell.liquidMl >= 0);
      liquid += cell.liquidMl;
    }
    close(liquid, Math.PI * base.unloadedRadiusM ** 2 * segment.lengthM * base.initialFill * 1e6);
  }
});

test('each named ring displays the solved stretch on both intact landmark paths', () => {
  const reference = displaySample(coupled.samples[0]);
  for (const sample of [coupled.samples[peak], coupled.samples[peak + 1]]) {
    const current = displaySample(sample);
    for (const { id } of scene.folds) {
      const patch = { sceneId: scene.id, sceneVersion: scene.version, foldId: id };
      const result = landmarkStretch({ ...patch, sample: reference }, { ...patch, sample: current });
      close(result.hoopStretch, cellAt(sample, id).hoopStretch);
      close(result.axialStretch, sample.axialStretch);
    }
  }
});

test('missing drive and loss of capacity invalidate the dependent suffix, not the prior samples', () => {
  const gap = solveSegment({ ...active, missingFrame: peak });
  assert.deepEqual(gap.samples, coupled.samples.slice(0, peak));
  assert.equal(gap.failure.fromFrame, peak);
  assert.match(gap.failure.reason, /Missing applied pressure/);
  const overload = solveSegment({ ...active, insidePressurePa: base.outsidePressurePa, hoopStiffnessNPerM: 3 });
  assert.match(overload.failure.reason, /capacity/);
  assert.ok(overload.samples.length > 0 && overload.samples.length < peak);
  assert.equal(overload.samples.length, overload.failure.fromFrame);
  assert.throws(() => solveSegment({ ...base, initialFill: null }), /initialFill/);
  assert.throws(() => solveSegment(active, { divisions: 144, substeps: 1 }), /Time step/);
});
