import assert from 'node:assert/strict';
import { test } from 'node:test';
import { measureSection } from '../review/fold-profile.js';
import { checkScene, layers, scene } from '../src/scenes/jejunum.js';
import { angle, changeStage, intactView, lastFrame, radiusAt, replayFor, sectionAt, sectors, station } from '../src/model/teaching.js';
import { journeyPose, route, stops } from '../src/model/journey.js';
import { makeVilli } from '../src/views/tissues.js';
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

test('the illustrative wave visits folds in material order and returns to its starting geometry', () => {
  const { samples, traces } = replayFor('wave');
  assert.deepEqual(samples[0].rings, samples.at(-1).rings);
  let lastPeak = -1;
  for (const { id } of scene.folds) {
    const series = traces.get(id);
    const peak = series.reduce((best, point, i) => point.narrowing > series[best].narrowing ? i : best, 0);
    assert.ok(peak > lastPeak);
    assert.ok(series[peak].narrowing > 19 && series[peak].shortening > 4);
    assert.equal(series[0].narrowing, 0);
    assert.equal(series.at(-1).shortening, 0);
    lastPeak = peak;
  }
});

test('villi share the mucosal surface and follow their material patch through each cut', () => {
  const villi = makeVilli();
  const visible = layers.map(() => true);
  const parts = (view, stage, mask = visible) => {
    const meshes = wallMeshes([], 'F03', view, stage, mask);
    const linings = meshes.filter(m => m.userData.lining);
    for (const mesh of linings) {
      assert.equal(mesh.userData.layer, layers.length - 1);
      villi.attach(mesh);
    }
    return linings;
  };
  const sites = mesh => mesh.children.flatMap(block => block.userData.sites);
  const [whole] = parts('outside', intactView());
  const all = new Set(sites(whole));
  assert.ok(all.size > 0);
  assert.deepEqual(new Set(sites(parts('lumen', intactView())[0])), all);
  const half = sites(parts('long', intactView())[0]);
  assert.equal(half.length, all.size / 2);
  assert.ok(half.every(site => all.has(site) && site.lz + site.rz <= 0));
  const [slice] = parts('cross', intactView());
  assert.ok(sites(slice).length > 0 && sites(slice).every(site => site.i === station(0) && site.u === 0));
  assert.deepEqual(parts('outside', intactView(), visible.with(-1, false)), []);
  for (const shape of ['ring', 'window']) {
    const stage = changeStage(intactView(), 'lift', 5, shape);
    const [attached, lifted] = parts('outside', stage);
    const patch = sites(lifted), rest = sites(attached);
    assert.ok(lifted.userData.lifted && patch.length > 0);
    assert.equal(rest.length + patch.length, all.size);
    assert.deepEqual(new Set([...rest, ...patch]), all);
    const [lens] = parts('lumen', stage);
    assert.deepEqual(sites(lens), rest);
    const remaining = new Set(rest);
    const [cutaway] = parts('long', stage);
    assert.deepEqual(sites(cutaway), half.filter(site => remaining.has(site)));
    const cut = sectionAt('F03', shape);
    assert.ok(patch.every(s => s.i >= cut.left && s.i < cut.right && s.j < cut.arc));
    const root = lifted.children[0];
    const s = root.userData.sites[0];
    for (const sample of [replayFor('wave').samples[0], replayFor('wave').samples[60]]) {
      deform(lifted, sample);
      villi.update(lifted, sample, 8, null);
      const stride = cut.right - cut.left + 1;
      const corners = lifted.geometry.attributes.position.array;
      const index = stride * (cut.arc + 1 + s.j) + s.i - cut.left;
      const d = Math.max(s.u + s.v - 1, 0);
      for (let k = 0; k < 3; k++) {
        const at = offset => corners[(index + offset) * 3 + k];
        const expected = (1 - s.u - s.v + d) * at(0) + (s.u - d) * at(1)
          + (s.v - d) * at(stride) + d * at(stride + 1);
        assert.ok(Math.abs(root.instanceMatrix.array[12 + k] - expected) < 1e-5);
      }
    }
  }
});

test('ridge adds depth inside the muscle boundary, not to the muscle coat', () => {
  const thickness = (i, a, b) => radiusAt(i, 0, a) - radiusAt(i, 0, b);
  const crest = station(0), gap = station(2.5);
  assert.ok(thickness(crest, 3, 5) > thickness(gap, 3, 5) + 1);
  assert.ok(Math.abs(thickness(crest, 1, 3) - thickness(gap, 1, 3)) < 1e-9);
});

test('the fly-through stays in the changing lumen and looks back at the last guided stop', () => {
  for (const sample of [replayFor('combined').samples[0], replayFor('combined').samples[60]]) {
    for (const stop of stops) {
      const pose = journeyPose(sample, stop.distance, 'center');
      const ring = sample.rings[station(stop.position)];
      assert.equal(Math.hypot(pose.eye[0] - ring.x, pose.eye[1] - ring.y, pose.eye[2]), 0);
    }
    for (let s = 0; s <= route.length; s += 0.25) {
      const { eye, station: at } = journeyPose(sample, s, 'wall');
      const i = Math.floor(at), u = at - i;
      const a = sample.rings[i], b = sample.rings[i + 1];
      const offset = Math.hypot(eye[0] - a.x - u * (b.x - a.x), eye[1] - a.y - u * (b.y - a.y), eye[2]);
      for (let j = 0; j < sectors; j++) {
        const bore = radiusAt(i, angle(j), layers.length) * a.scale;
        assert.ok(bore - offset > 0.6, 'The camera must also clear the schematic villus tips');
      }
    }
    const end = journeyPose(sample, route.length, 'guided');
    const axis = sample.rings[end.station];
    assert.ok(end.direction[0] * axis.tx + end.direction[1] * axis.ty < -0.99);
    assert.throws(() => journeyPose(sample, route.length + 1, 'guided'), /Outside/);
  }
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
