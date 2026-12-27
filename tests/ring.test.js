import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareRings, landmarkStretch, passiveResponse, ringCase, ringLoad } from '../review/ring-comparison.js';
import { replayFor, station } from '../src/model/teaching.js';
import { scene } from '../src/scenes/jejunum.js';

const base = ringCase.inputs;

test('the pressure reference is a difference, not the internal reading', () => {
  const shifted = {
    ...base, insidePressurePa: base.insidePressurePa + 300, outsidePressurePa: base.outsidePressurePa + 300,
  };
  assert.deepEqual(ringLoad(shifted), ringLoad(base));
  assert.deepEqual(ringLoad({ ...base, insidePressurePa: base.outsidePressurePa }), { pressurePa: 0, q: 0 });
});

test('the reference rejects incompatible controls, wrong units and loads outside its domain', () => {
  for (const [field, value] of [
    ['unloadedRadiusM', 0], ['fixedLengthM', -1], ['hoopStiffnessNPerM', 0],
    ['insidePressurePa', '120'], ['outsidePressurePa', undefined], ['hoopStiffnessNPerM', Infinity],
    ['loadedRadiusM', 0.011], ['unloadedRadiusMm', 10],
  ]) {
    assert.throws(() => ringLoad({ ...base, [field]: value }), new RegExp(field));
  }
  const limit = base.outsidePressurePa + base.hoopStiffnessNPerM / base.unloadedRadiusM;
  for (const insidePressurePa of [base.outsidePressurePa - 1, limit, limit + 1]) {
    assert.throws(() => ringLoad({ ...base, insidePressurePa }), /0 <= q < 1/);
  }
});

const frame = (id, n) => ({
  sceneId: scene.id, sceneVersion: scene.version, foldId: 'F03', sample: replayFor(id).samples[n],
});

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) <= 1e-8, `${actual} differs from ${expected}`);
}

test('the intact F03 perimeter and curved axis give separate, unrounded stretch ratios', () => {
  const initial = frame('combined', 0);
  const result = landmarkStretch(initial, frame('combined', 60));
  close(result.hoopStretch, 0.8);
  close(result.axialStretch, 0.95);
  close(result.reference.axialSpanMm, scene.landmarkSpan);
  assert.notEqual(result.hoopStretch, landmarkStretch(initial, frame('combined', 61)).hoopStretch);
  const camera = landmarkStretch(frame('camera', 0), { ...frame('camera', 60), teardown: { step: 5, dx: 42 } });
  close(camera.hoopStretch, 1);
  close(camera.axialStretch, 1);
});

test('lost identity, missing landmarks and collapsed references cannot yield a stretch', () => {
  const current = frame('combined', 60);
  const ref = structuredClone(frame('combined', 0));
  assert.throws(() => landmarkStretch(undefined, current), /reference foldId/);
  assert.throws(() => landmarkStretch({ ...ref, foldId: 'F02' }, current), /mismatched/);
  assert.throws(() => landmarkStretch(ref, { ...current, sceneVersion: 'other' }), /version/);
  const center = station(scene.folds.find(f => f.id === ref.foldId).position);
  const rings = ref.sample.rings;
  rings[center].scale = 0;
  assert.throws(() => landmarkStretch(ref, current), /reference ring/);
  rings[center].scale = 1;
  for (const ring of rings) ring.x = ring.y = 0;
  assert.throws(() => landmarkStretch(ref, current), /reference circumference or axial span/);
  delete rings[center - 1];
  assert.throws(() => landmarkStretch(ref, current), /reference axial landmark/);
});

test('a passive ring stays put at equal pressures and balances hoop tension at the loaded radius', () => {
  for (const [stiffness, stretch] of [[10, 10 / 9], [20, 20 / 19]]) {
    const inputs = { ...base, hoopStiffnessNPerM: stiffness };
    const rest = passiveResponse({ ...inputs, insidePressurePa: base.outsidePressurePa });
    assert.equal(rest.radiusM, base.unloadedRadiusM);
    assert.equal(rest.tensionNPerM, 0);
    const loaded = passiveResponse(inputs);
    close(loaded.hoopStretch, stretch);
    close(loaded.radiusM, base.unloadedRadiusM * stretch);
    close(loaded.tensionNPerM, stiffness * (stretch - 1));
    close(loaded.tensionNPerM, (inputs.insidePressurePa - inputs.outsidePressurePa) * loaded.radiusM);
    assert.equal(loaded.lengthM, base.fixedLengthM);
    assert.equal(loaded.axialStretch, 1);
  }
  assert.throws(() => passiveResponse({
    ...base, insidePressurePa: 20.75, unloadedRadiusM: Number.MAX_VALUE, hoopStiffnessNPerM: Number.MAX_VALUE,
  }), /unbalanced/);
});

test('only stiffness can change; view state and derived outputs are not physical inputs', () => {
  const original = { inputs: { ...base }, camera: 'outside' };
  const snapshot = structuredClone(original);
  const candidate = {
    inputs: { ...base, hoopStiffnessNPerM: 20 }, camera: 'lumen', teardown: { step: 4 }, hoopStretch: 99,
  };
  const pair = compareRings(original, candidate);
  assert.equal(pair.change.field, 'hoopStiffnessNPerM');
  assert.ok(pair.baseline.radiusM > pair.comparison.radiusM);
  close(pair.comparison.hoopStretch, 20 / 19);
  assert.throws(() => compareRings(original, { ...candidate, inputs: base }), /Changed inputs: none/);
  assert.deepEqual(original, snapshot);
});

test('indistinguishable shapes can carry different tensions and still fail the one-change check', () => {
  const a = passiveResponse(base);
  const other = {
    ...base, hoopStiffnessNPerM: 2 * base.hoopStiffnessNPerM,
    insidePressurePa: base.outsidePressurePa + 2 * a.pressurePa,
  };
  const b = passiveResponse(other);
  close(b.radiusM, a.radiusM);
  close(b.tensionNPerM, 2 * a.tensionNPerM);
  assert.throws(() => compareRings({ inputs: base }, { inputs: other }), /Changed inputs: hoopStiffnessNPerM, insidePressurePa/);
  assert.deepEqual(passiveResponse(base), a);
});
