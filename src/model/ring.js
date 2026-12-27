import { dimensions, lastFrame, lastStation, station } from './teaching.js';
import { scene } from '../scenes/jejunum.js';

export class MechanicsError extends Error {}

export const ringCase = Object.freeze({
  id: 'uniform-passive-ring', version: '1.0',
  source: 'Synthetic test inputs chosen for simple ratios, not measurements of bowel.',
  reference: 'Stress-free circular ring at equal pressures. Loaded radius is an output.',
  pressure: 'Inside minus outside, both in Pa relative to the same datum.',
  restraint: 'Fixed axial length, uniform neighboring rings, no end-cap load.',
  assumptions: 'Thin membrane, no activation, flow, capsule or contact. Failure strength unknown.',
  law: 'N = K (r / R0 - 1) = (insidePressurePa - outsidePressurePa) r',
  ratioTolerance: 1e-8,
  inputs: Object.freeze({
    unloadedRadiusM: 0.01, fixedLengthM: 0.05, hoopStiffnessNPerM: 10,
    insidePressurePa: 120, outsidePressurePa: 20,
  }),
});

const fields = Object.keys(ringCase.inputs);

export function ringLoad(inputs) {
  if (!inputs || typeof inputs !== 'object') throw new MechanicsError('Missing ring inputs');
  const extra = Object.keys(inputs).filter(key => !fields.includes(key));
  if (extra.length) {
    throw new MechanicsError(`Unsupported inputs: ${extra.join(', ')}. Pressure control fixes the load, not the loaded radius.`);
  }
  for (const key of fields) {
    if (!Number.isFinite(inputs[key])) throw new MechanicsError(`Missing or invalid ${key}`);
  }
  for (const key of ['unloadedRadiusM', 'fixedLengthM', 'hoopStiffnessNPerM']) {
    if (inputs[key] <= 0) throw new MechanicsError(`${key} must be positive`);
  }
  const pressurePa = inputs.insidePressurePa - inputs.outsidePressurePa;
  const q = pressurePa * inputs.unloadedRadiusM / inputs.hoopStiffnessNPerM;
  if (pressurePa < 0 || !Number.isFinite(q) || q >= 1) {
    throw new MechanicsError('insidePressurePa - outsidePressurePa must give 0 <= q < 1 for this radius and stiffness');
  }
  return { pressurePa, q };
}

export function landmarkStretch(reference, current) {
  const fold = scene.folds.find(f => f.id === reference?.foldId);
  if (!fold || fold.id !== current?.foldId) throw new Error('Missing or mismatched reference foldId');
  const center = station(fold.position);
  const half = scene.landmarkSpan / (2 * scene.step);
  function measure(record, label) {
    if (record.sceneId !== scene.id || record.sceneVersion !== scene.version) {
      throw new Error(`Missing or mismatched ${label} scene or version`);
    }
    const rings = record.sample?.rings;
    if (!Array.isArray(rings) || rings.length !== lastStation + 1) {
      throw new Error(`Missing or mismatched ${label} stations`);
    }
    const { frame } = record.sample;
    if (!Number.isInteger(frame) || frame < 0 || frame > lastFrame) throw new Error(`Invalid ${label} frame`);
    for (let i = center - half; i <= center + half; i++) {
      if (!Number.isFinite(rings[i]?.x) || !Number.isFinite(rings[i]?.y)) {
        throw new Error(`Missing ${label} axial landmark at station ${i}`);
      }
    }
    const { scale, tx, ty } = rings[center];
    if (![scale, tx, ty].every(Number.isFinite) || scale <= 0 || Math.abs(Math.hypot(tx, ty) - 1) > ringCase.ratioTolerance) {
      throw new Error(`Invalid ${label} ring geometry`);
    }
    const { circumference, span } = dimensions(record.sample, center);
    if (![circumference, span].every(n => Number.isFinite(n) && n > 0)) {
      throw new Error(`Invalid ${label} circumference or axial span`);
    }
    return { frame, circumferenceMm: circumference, axialSpanMm: span };
  }
  const start = measure(reference, 'reference');
  const end = measure(current, 'current');
  const hoopStretch = end.circumferenceMm / start.circumferenceMm;
  const axialStretch = end.axialSpanMm / start.axialSpanMm;
  if (![hoopStretch, axialStretch].every(n => Number.isFinite(n) && n > 0)) throw new Error('Invalid stretch ratio');
  return {
    sceneId: scene.id, sceneVersion: scene.version, foldId: fold.id, reference: start, current: end,
    hoopStretch, axialStretch,
  };
}

export function hoopRatio(inputs, pressurePa, activeNPerM) {
  return (inputs.hoopStiffnessNPerM - activeNPerM)
    / (inputs.hoopStiffnessNPerM - pressurePa * inputs.unloadedRadiusM);
}

export function hoopResponse(inputs, pressurePa, activeNPerM) {
  const q = pressurePa * inputs.unloadedRadiusM / inputs.hoopStiffnessNPerM;
  const hoopStretch = hoopRatio(inputs, pressurePa, activeNPerM);
  const radiusM = inputs.unloadedRadiusM * hoopStretch;
  const tensionNPerM = pressurePa * radiusM;
  const materialTension = inputs.hoopStiffnessNPerM * (hoopStretch - 1) + activeNPerM;
  // Normalize by K at rest so zero pressure does not require dividing by zero tension.
  const balanceError = Math.abs(materialTension - tensionNPerM) / Math.max(inputs.hoopStiffnessNPerM, tensionNPerM);
  if (q < 0 || q >= 1 || radiusM <= 0 || !Number.isFinite(balanceError) || balanceError > ringCase.ratioTolerance) {
    throw new MechanicsError('Nonfinite or unbalanced ring response');
  }
  return { pressurePa, q, radiusM, hoopStretch, tensionNPerM, balanceError };
}

export function passiveResponse(inputs) {
  const { pressurePa } = ringLoad(inputs);
  return { ...hoopResponse(inputs, pressurePa, 0), lengthM: inputs.fixedLengthM, axialStretch: 1 };
}

// Only the physical inputs belong to the comparison, never view settings or derived readings.
export function stiffnessChange(a, b) {
  if (!a || !b) throw new MechanicsError('Both runs require ring inputs');
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  const changes = [...keys].filter(key => a[key] !== b[key]);
  if (changes.length !== 1 || changes[0] !== 'hoopStiffnessNPerM') {
    throw new MechanicsError(`Change only hoopStiffnessNPerM. Changed inputs: ${changes.join(', ') || 'none'}`);
  }
  return { field: changes[0], from: a.hoopStiffnessNPerM, to: b.hoopStiffnessNPerM };
}

export function compareRings(baseline, candidate) {
  const a = baseline?.inputs, b = candidate?.inputs;
  return {
    change: stiffnessChange(a, b),
    baseline: passiveResponse(a), comparison: passiveResponse(b),
  };
}
