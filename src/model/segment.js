import { MechanicsError, hoopRatio, hoopResponse, ringCase, ringLoad, stiffnessChange } from './ring.js';
import { lastFrame, lastStation, replayFor, station } from './teaching.js';
import { scene } from '../scenes/jejunum.js';

const { unloadedRadiusM, hoopStiffnessNPerM, insidePressurePa, outsidePressurePa } = ringCase.inputs;

export const segment = Object.freeze({
  id: 'linked-rings', version: '1.0', lengthM: scene.length / 1000,
  divisions: 36, substeps: 5, axialStiffnessNPerM: 10,
  circularPeakNPerM: 2.5, longitudinalPeakNPerM: 1.5, pulseWidthM: 0.012,
  liquidGainPa: 300, mobilityM2PerPaS: 6e-8, slackFraction: 0.5,
  inputs: Object.freeze({
    unloadedRadiusM, hoopStiffnessNPerM, insidePressurePa, outsidePressurePa,
    circular: false, longitudinal: false, restraintNPerM: 5, initialFill: 0.5, missingFrame: null,
  }),
});

function checkInputs(inputs) {
  if (!inputs) throw new MechanicsError('Missing segment inputs');
  const unknown = Object.keys(inputs).filter(key => !Object.hasOwn(segment.inputs, key));
  if (unknown.length) throw new MechanicsError(`Unsupported segment inputs: ${unknown.join(', ')}`);
  const load = ringLoad({
    unloadedRadiusM: inputs.unloadedRadiusM, fixedLengthM: segment.lengthM,
    hoopStiffnessNPerM: inputs.hoopStiffnessNPerM,
    insidePressurePa: inputs.insidePressurePa, outsidePressurePa: inputs.outsidePressurePa,
  });
  for (const field of ['circular', 'longitudinal']) {
    if (typeof inputs[field] !== 'boolean') throw new MechanicsError(`Missing or invalid ${field} drive`);
  }
  if (!Number.isFinite(inputs.restraintNPerM) || inputs.restraintNPerM < 0) throw new MechanicsError('Invalid restraintNPerM');
  if (!Number.isFinite(inputs.initialFill) || inputs.initialFill < 0 || inputs.initialFill > segment.slackFraction) {
    throw new MechanicsError('initialFill must be between zero and half full');
  }
  const gap = inputs.missingFrame;
  if (gap !== null && (!Number.isInteger(gap) || gap < 0 || gap > lastFrame)) {
    throw new MechanicsError('Invalid missingFrame');
  }
  return load.pressurePa;
}

function pocket(inputs, site, liquidMl, drivePa, axialStretch, circularNPerM) {
  if (!Number.isFinite(liquidMl) || liquidMl < 0) throw new MechanicsError('Invalid pocket liquid volume');
  const active = circularNPerM * site.profile;
  const amount = liquidMl / site.referenceMl;
  // Liquid above the slack volume raises pressure. More pressure expands the
  // pocket, so the pressure residual is monotone on the supported branch.
  function backPressure(p) {
    const hoop = hoopRatio(inputs, p, active);
    return segment.liquidGainPa * Math.max(0, amount - segment.slackFraction * axialStretch * hoop ** 2);
  }
  if (active >= inputs.hoopStiffnessNPerM) throw new MechanicsError('Circular input exceeds the supported ring response');
  let pressure = drivePa;
  const excess = backPressure(drivePa);
  if (excess > 0) {
    let lo = drivePa, hi = drivePa + excess;
    if (hi * inputs.unloadedRadiusM >= inputs.hoopStiffnessNPerM) {
      throw new MechanicsError('Pocket pressure outside the supported ring range');
    }
    for (let j = 0; j < 36; j++) {
      const mid = (lo + hi) / 2;
      if (mid - drivePa < backPressure(mid)) lo = mid;
      else hi = mid;
    }
    pressure = (lo + hi) / 2;
  }
  const wall = hoopResponse(inputs, pressure, active);
  const capacityMl = site.referenceMl * axialStretch * wall.hoopStretch ** 2;
  if (!(capacityMl > 0) || !Number.isFinite(capacityMl) || capacityMl < liquidMl) {
    throw new MechanicsError('Insufficient pocket capacity');
  }
  if (Math.abs(pressure - drivePa - backPressure(pressure)) > 1e-7) {
    throw new MechanicsError('Pocket pressure did not converge');
  }
  return {
    ...wall, circularNPerM: active, liquidMl, freeMl: capacityMl - liquidMl,
    fill: liquidMl / capacityMl, contents: liquidMl === 0 ? 'dry' : 'liquid present',
  };
}

export function solveSegment(inputs, { divisions = segment.divisions, substeps = segment.substeps } = {}) {
  const peakPa = checkInputs(inputs);
  const dx = segment.lengthM / divisions;
  const dt = 1 / (scene.fps * substeps);
  const stride = lastStation / divisions;
  if (!Number.isInteger(divisions) || divisions < 1 || !Number.isInteger(stride)
    || scene.folds.some(f => station(f.position) % stride !== 0)) {
    throw new MechanicsError('The spatial grid must resolve every named ring');
  }
  if (!Number.isInteger(substeps) || substeps < 1 || segment.mobilityM2PerPaS * segment.liquidGainPa * dt / dx ** 2 > 0.5) {
    throw new MechanicsError('Time step too large for conservative liquid exchange');
  }

  // Each interior ring owns half the distance to each neighbor. The two
  // end pockets are half width and their outward faces carry no flow.
  const area = Math.PI * inputs.unloadedRadiusM ** 2;
  const sites = Array.from({ length: divisions + 1 }, (_, i) => {
    const x = (i - divisions / 2) * dx;
    return {
      referenceMl: area * dx * 1e6 * (i === 0 || i === divisions ? 0.5 : 1),
      profile: Math.exp(-0.5 * (x / segment.pulseWidthM) ** 2),
    };
  });
  const transfer = segment.mobilityM2PerPaS * area * 1e6 * dt / dx;
  const volume = sites.map(site => inputs.initialFill * site.referenceMl);
  const initialMl = volume.reduce((sum, v) => sum + v, 0);
  const samples = [];
  const run = { inputs: { ...inputs }, samples, stride, dx, dt, initialMl, failure: null };
  const steps = lastFrame * substeps;
  let step = 0;
  try {
    for (; step <= steps; step++) {
      if (inputs.missingFrame !== null && step === inputs.missingFrame * substeps) {
        throw new MechanicsError('Missing applied pressure');
      }
      const pulse = step === steps ? 0 : Math.sin(Math.PI * step / steps) ** 2;
      const drivePa = peakPa * pulse;
      const circular = inputs.circular ? segment.circularPeakNPerM * pulse : 0;
      const longitudinalNPerM = inputs.longitudinal ? segment.longitudinalPeakNPerM * pulse : 0;
      const axialStretch = 1 - longitudinalNPerM / (segment.axialStiffnessNPerM + inputs.restraintNPerM);
      const axialTensionNPerM = inputs.restraintNPerM * (1 - axialStretch);
      const cells = sites.map((site, i) => pocket(inputs, site, volume[i], drivePa, axialStretch, circular));
      const totalMl = volume.reduce((sum, v) => sum + v, 0);
      if (Math.abs(totalMl - initialMl) > 1e-10 * initialMl) throw new MechanicsError('Liquid balance failed');
      if (step % substeps === 0) {
        const frame = step / substeps;
        samples.push({ frame, time: frame / scene.fps, drivePa, longitudinalNPerM, axialStretch, axialTensionNPerM, cells, totalMl });
      }
      if (step === steps) break;
      for (let i = 0; i < divisions; i++) {
        const movedMl = transfer * (cells[i].pressurePa - cells[i + 1].pressurePa);
        volume[i] -= movedMl;
        volume[i + 1] += movedMl;
      }
    }
  } catch (error) {
    if (!(error instanceof MechanicsError)) throw error;
    // Once an update is lost there is no defensible initial volume for later samples.
    run.failure = { time: step * dt, fromFrame: samples.length, reason: error.message };
  }
  return run;
}

export function segmentPair(inputs, candidate, solve = solveSegment) {
  const change = candidate ? stiffnessChange(inputs, candidate) : null;
  const baseline = solve(inputs);
  const comparison = candidate ? solve(candidate) : null;
  const failures = [baseline.failure, comparison?.failure].filter(Boolean);
  const failure = failures.sort((a, b) => a.time - b.time)[0] ?? null;
  return { baseline, comparison, change, failure };
}

export function cellAt(sample, foldId) {
  const fold = scene.folds.find(f => f.id === foldId);
  if (!fold) throw new MechanicsError('Select an available fold');
  return sample.cells[station(fold.position) * (sample.cells.length - 1) / lastStation];
}

// Transfer stretches, never effective bore radii or liquid levels, to the enlarged illustration.
export function displaySample(sample) {
  const stride = lastStation / (sample.cells.length - 1);
  const rings = replayFor('combined').samples[0].rings.map(({ x, y, tx, ty }, i) => {
    const j = Math.min(Math.floor(i / stride), sample.cells.length - 2);
    const a = sample.cells[j].hoopStretch, b = sample.cells[j + 1].hoopStretch;
    return { x: x * sample.axialStretch, y: y * sample.axialStretch, tx, ty, scale: a + (b - a) * (i / stride - j) };
  });
  return { frame: sample.frame, time: sample.time, calculated: true, orbit: 0, rings };
}
