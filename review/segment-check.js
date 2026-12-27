// T-030: compare equal material stations and output times. Raw pocket volumes
// are grid-dependent, so compare occupied fractions instead.
import { cellAt, segment, segmentPair, solveSegment } from '../src/model/segment.js';
import { lastFrame } from '../src/model/teaching.js';

const limits = {
  hoopStretch: 0.002, axialStretch: 0.002, pressurePa: 2,
  tensionNPerM: 0.025, axialTensionNPerM: 0.025, fill: 0.02,
};
const { divisions, substeps, inputs } = segment;
const grids = [
  { divisions, substeps: 2 * substeps },
  { divisions: 2 * divisions, substeps },
  { divisions: 2 * divisions, substeps: 2 * substeps },
].map(grid => ({ grid, maxima: Object.fromEntries(Object.keys(limits).map(key => [key, 0])), reversals: 0 }));

function pairFor(base, grid) {
  const other = { ...base, hoopStiffnessNPerM: 2 * base.hoopStiffnessNPerM };
  const pair = segmentPair(base, other, input => solveSegment(input, grid));
  if (pair.failure) throw new Error(`${pair.failure.reason} at ${pair.failure.time} s`);
  return pair;
}

function ordering(pair, frame, index) {
  const a = pair.baseline.samples[frame].cells[index].hoopStretch;
  const b = pair.comparison.samples[frame].cells[index].hoopStretch;
  return Math.abs(a - b) > limits.hoopStretch ? Math.sign(a - b) : 0;
}

function compare(original, variant, maxima) {
  const stride = original.baseline.stride / variant.baseline.stride;
  let reversals = 0;
  for (let frame = 0; frame <= lastFrame; frame++) {
    for (let i = 0; i <= divisions; i++) {
      const j = i * stride;
      if (ordering(original, frame, i) * ordering(variant, frame, j) < 0) reversals++;
      if (!maxima) continue;
      for (const run of ['baseline', 'comparison']) {
        const a = original[run].samples[frame], b = variant[run].samples[frame];
        for (const key of Object.keys(limits)) {
          const difference = Object.hasOwn(a, key) ? a[key] - b[key] : a.cells[i][key] - b.cells[j][key];
          maxima[key] = Math.max(maxima[key], Math.abs(difference));
        }
      }
    }
  }
  return reversals;
}

let scenarios = 0;
for (const circular of [false, true]) {
  for (const longitudinal of [false, true]) {
    for (const initialFill of [0, inputs.initialFill]) {
      for (const insidePressurePa of [inputs.outsidePressurePa, inputs.insidePressurePa]) {
        const base = { ...inputs, circular, longitudinal, initialFill, insidePressurePa };
        const reference = pairFor(base);
        for (const result of grids) {
          result.reversals += compare(reference, pairFor(base, result.grid), result.maxima);
        }
        scenarios++;
      }
    }
  }
}

const combined = { ...inputs, circular: true, longitudinal: true };
const nominal = pairFor(combined);
const restraint = [0, inputs.restraintNPerM, 20].map(restraintNPerM => {
  const pair = pairFor({ ...combined, restraintNPerM });
  const mid = pair.baseline.samples[lastFrame / 2];
  return {
    restraintNPerM, axialStretch: mid.axialStretch,
    baselineHoop: cellAt(mid, 'F03').hoopStretch,
    stifferHoop: cellAt(pair.comparison.samples[mid.frame], 'F03').hoopStretch,
    reversals: compare(nominal, pair),
  };
});
const flags = [];
for (const { grid, maxima, reversals } of grids) {
  for (const [key, limit] of Object.entries(limits)) {
    if (!(maxima[key] <= limit)) flags.push({ grid, key, error: maxima[key], limit });
  }
  if (reversals) flags.push({ grid, reversals });
}
for (const { restraintNPerM, reversals } of restraint) {
  if (reversals) flags.push({ restraintNPerM, reversals });
}
console.log(JSON.stringify({ model: segment.id, version: segment.version, scenarios, limits, grids, restraint, flags }, null, 2));
if (flags.length) process.exitCode = 1;
