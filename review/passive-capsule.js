import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { MechanicsError } from '../src/model/ring.js';
import { segment, solveSegment } from '../src/model/segment.js';
import { lastFrame } from '../src/model/teaching.js';

// M3 static controls, separate from both the viewing camera and any motion solver.
export const capsule = Object.freeze({
  id: 'passive-clearance', version: '1.0',
  provenance: 'Synthetic arithmetic fixture, not a product or a human dimension.',
  shape: 'spherocylinder', radiusM: 0.003, barrelLengthM: 0.010, massKg: 0.0004,
  pose: 'At rest, centered at F03, coaxial with a straight reference tube.',
  contents: 'Sealed inert ballast; no tracer or release throughout the comparison.',
  foldHalfWidthM: 0.004, foldDepthM: 0.002,
});

const solidMl = Math.PI * capsule.radiusM ** 2 * (capsule.barrelLengthM + 4 * capsule.radiusM / 3) * 1e6;

function boreMl(radius, throat) {
  // The central triangular ridge removes volume from two equal conical frusta.
  const width = 2 * capsule.foldHalfWidthM;
  const shoulders = (segment.lengthM - width) * radius ** 2;
  const waist = width * (radius ** 2 + radius * throat + throat ** 2) / 3;
  return Math.PI * (shoulders + waist) * 1e6;
}

function reactions(gapM, loads) {
  if (gapM < -1e-12) throw new MechanicsError('Unsupported overlap at the fold; no contact result');
  const clear = gapM > 1e-12;
  if (!clear && loads == null) return { state: 'touching', reason: 'Reaction not determined by geometry' };
  if (clear && loads != null) throw new MechanicsError('Cannot prescribe contact across an open gap');
  const { upperN, lowerN } = clear ? { upperN: 0, lowerN: 0 } : loads;
  if (![upperN, lowerN].every(n => Number.isFinite(n) && n >= 0) || !Number.isFinite(upperN + lowerN)) {
    throw new MechanicsError('Both opposing normal load magnitudes must be finite and nonnegative');
  }
  return {
    state: clear ? 'clear' : 'touching', summedCompressionN: upperN + lowerN,
    capsuleNetYN: lowerN - upperN, wallNetYN: upperN - lowerN,
  };
}

export function passiveSnapshot(sample, depthM = capsule.foldDepthM, loads) {
  const first = sample?.cells?.[0];
  const r0 = segment.inputs.unloadedRadiusM;
  if (!first || !Number.isInteger(sample.frame) || sample.frame < 0 || sample.frame > lastFrame
    || !Number.isFinite(first.hoopStretch) || first.hoopStretch < 1
    || !Number.isFinite(first.pressurePa) || first.pressurePa < 0
    || sample.axialStretch !== 1 || sample.longitudinalNPerM !== 0
    || !sample.cells.every(c => c.hoopStretch === first.hoopStretch && c.pressurePa === first.pressurePa
      && c.radiusM === r0 * c.hoopStretch && c.circularNPerM === 0)) {
    throw new MechanicsError('A uniform passive sample is required; no active trajectory is supported');
  }
  if (!Number.isFinite(depthM) || depthM < 0 || depthM >= r0) throw new MechanicsError('Invalid fold depth');
  const throat = (r0 - depthM) * first.hoopStretch;
  const gapM = throat - capsule.radiusM;
  const contact = reactions(gapM, loads);
  const emptyBoreMl = boreMl(r0 * first.hoopStretch, throat);
  const liquidMl = (boreMl(r0, r0 - depthM) - solidMl) * segment.inputs.initialFill;
  const freeMl = emptyBoreMl - solidMl - liquidMl;
  if (freeMl < 0 || !Number.isFinite(freeMl)) throw new MechanicsError('Insufficient available volume');
  return {
    frame: sample.frame, pressurePa: first.pressurePa, gapM, contact,
    emptyBoreMl, solidMl, liquidMl, freeMl,
  };
}

export function capsuleChecks() {
  const run = solveSegment(segment.inputs);
  if (run.failure) throw new MechanicsError(run.failure.reason);
  const quiet = run.samples[0];
  const tangent = segment.inputs.unloadedRadiusM - capsule.radiusM;
  const loaded = passiveSnapshot(run.samples[lastFrame / 2]);
  const opposed = passiveSnapshot(quiet, tangent, { upperN: 0.001, lowerN: 0.001 });
  assert.ok(loaded.pressurePa > 0 && loaded.gapM > 0 && loaded.contact.summedCompressionN === 0);
  assert.ok(opposed.contact.summedCompressionN > 0 && opposed.contact.capsuleNetYN === 0);
  assert.throws(() => passiveSnapshot(quiet, tangent + 0.001), /Unsupported overlap/);
  return {
    capsule, reference: passiveSnapshot(quiet), loaded,
    contactControl: {
      depthM: tangent, touchOnly: passiveSnapshot(quiet, tangent).contact,
      source: 'Two imposed 1 mN reactions, not a tissue law.', opposed,
    },
    overlap: 'Rejected; no reaction inferred from intersection.',
    limits: 'Static geometry and load bookkeeping only. No travel, rotation or fluid feedback from the solid.',
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(capsuleChecks(), null, 2));
}
