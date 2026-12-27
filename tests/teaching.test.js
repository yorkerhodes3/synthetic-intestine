import assert from 'node:assert/strict';
import { test } from 'node:test';
import { measureSection } from '../review/fold-profile.js';
import { checkScene, layers, scene } from '../src/scenes/jejunum.js';
import { changeStage, intactView, lastFrame, radiusAt, replayFor, sectionAt, station } from '../src/model/teaching.js';
import { deform, wallMeshes } from '../src/views/wall.js';

test('a tracked ring and its axial landmarks distinguish the three motions from a camera change', () => {
  for (const [mode, around, along] of [
    ['combined', 20, 5], ['narrowing', 20, 0], ['shortening', 0, 5], ['camera', 0, 0],
  ]) {
    const run = replayFor(mode);
    const trace = run.traces.get('F03');
    const middle = trace[lastFrame / 2];
    assert.ok(Math.abs(middle.narrowing - around) < 1e-8);
    assert.ok(Math.abs(middle.shortening - along) < 1e-8);
    assert.ok(Math.abs(middle.span - trace[0].span * (1 - along / 100)) < 1e-8);
    assert.ok(Math.abs(trace.at(-1).circumference - trace[0].circumference) < 1e-8);
    if (mode === 'camera') {
      assert.notEqual(run.samples[0].orbit, run.samples[lastFrame / 2].orbit);
      assert.deepEqual(run.samples[0].rings, run.samples[lastFrame / 2].rings);
    }
  }
});

test('shortening alone keeps every tracked circumference exactly at its reference', () => {
  for (const [fold, readings] of replayFor('shortening').traces) {
    for (const reading of readings) {
      assert.equal(reading.circumference, readings[0].circumference, fold);
      assert.equal(reading.narrowing, 0, fold);
    }
  }
});

test('ridge adds depth inside the muscle boundary, not to the muscle coat', () => {
  const thickness = (i, a, b) => radiusAt(i, 0, a) - radiusAt(i, 0, b);
  const crest = station(0), gap = station(2.5);
  assert.ok(thickness(crest, 3, 5) > thickness(gap, 3, 5) + 1);
  assert.ok(Math.abs(thickness(crest, 1, 3) - thickness(gap, 1, 3)) < 1e-9);
});

test('section relief uses the deepest point perpendicular to the crest line in either direction', () => {
  const section = [[10, 4], [11, 7], [10, 9], [16, 12]];
  assert.deepEqual(measureSection(section, 0.5), { spanMm: 5, reliefMm: 1.5, troughIndex: 2 });
  assert.deepEqual(measureSection(section.toReversed(), 0.5), { spanMm: 5, reliefMm: 1.5, troughIndex: 1 });
});

test('an uncalibrated or ambiguous section cannot identify a trough', () => {
  const a = [0, 0], b = [1, 1], c = [3, 0];
  assert.throws(() => measureSection([a, b, c], undefined), /scale/);
  assert.throws(() => measureSection([a, b, a], 1), /distinct/);
  assert.throws(() => measureSection([a, [4, 1], c], 1), /between/);
  assert.throws(() => measureSection([a, b, [2, 1], c], 1), /unique/);
});

test('each peel moves the free edge without moving the seam', () => {
  const sample = replayFor('combined').samples[30];
  const stage = changeStage(intactView(), 'peel', 4);
  const meshes = wallMeshes([], 'F03', 'outside', stage, layers.map(() => true));
  const pieces = meshes.filter(m => m.userData.piece);
  assert.equal(pieces.length, 4);
  const cut = sectionAt('F03', 'window');
  const stride = cut.right - cut.left + 1;
  for (const mesh of pieces) {
    deform(mesh, sample, 0);
    const vertices = mesh.geometry.getAttribute('position');
    const closed = vertices.array.slice();
    deform(mesh, sample, 4);
    assert.deepEqual(vertices.array.slice(0, stride * 3), closed.slice(0, stride * 3));
    const tip = stride * cut.arc * 3;
    assert.notDeepEqual(vertices.array.slice(tip, tip + 3), closed.slice(tip, tip + 3));
    deform(mesh, sample, 0);
    assert.deepEqual(vertices.array, closed);
  }
});

test('detached window and ring still cover the original patch as time advances', () => {
  const { samples } = replayFor('combined');
  const visible = layers.map(() => true);
  const intact = wallMeshes([], 'F02', 'outside', intactView(), visible)[0];
  function vertices(mesh, sample, at) {
    deform(mesh, sample);
    const points = new Set();
    const coords = mesh.geometry.getAttribute('position').array;
    for (let i = 0; i < coords.length; i += 3) {
      if (mesh.userData.local[i] === at) points.add(coords.subarray(i, i + 3).join(','));
    }
    return points;
  }
  for (const shape of ['window', 'ring']) {
    const stage = changeStage(intactView(), 'lift', 5, shape);
    const wall = wallMeshes([], 'F02', 'outside', stage, visible);
    const parts = wall.filter(m => m.userData.lifted);
    assert.equal(parts.length, 5);
    const cut = sectionAt('F02', shape);
    for (const sample of [samples[25], samples[26], samples[60]]) {
      const reference = vertices(intact, sample, cut.i);
      const remaining = vertices(wall[0], sample, cut.i);
      const piece = vertices(parts[0], sample, cut.i);
      assert.ok(reference.size > remaining.size);
      assert.equal(remaining.size === 0, shape === 'ring');
      for (const vertex of reference) assert.ok(remaining.has(vertex) || piece.has(vertex));
      const rim = vertices(wall[0], sample, cut.left);
      assert.ok([...vertices(parts[0], sample, cut.left)].every(v => rim.has(v)));
    }
  }
});

test('missing geometry, attribution or selection is a named failure', () => {
  assert.throws(() => checkScene({ ...scene, radius: undefined }), /radius/);
  assert.throws(() => checkScene({ ...scene, provenance: {} }), /provenance.geometry/);
  const [a, b] = scene.folds;
  assert.throws(() => checkScene({ ...scene, folds: [{ ...a, name: '' }] }), /F01.name/);
  assert.throws(() => checkScene({ ...scene, folds: [a, { ...b, position: a.position }] }), /F02.position/);
  assert.throws(() => sectionAt(null, 'window'), /Select a fold/);
  assert.throws(() => sectionAt('F02', 'other'), /cutout/);
  assert.throws(() => changeStage(intactView(), 'peel', 5), /stage/);
});
