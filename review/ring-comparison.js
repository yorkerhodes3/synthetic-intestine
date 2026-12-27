import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { compareRings, landmarkStretch, passiveResponse, ringCase } from '../src/model/ring.js';
import { replayFor } from '../src/model/teaching.js';
import { checkScene, scene } from '../src/scenes/jejunum.js';

export { compareRings, landmarkStretch, passiveResponse, ringCase };
export { ringLoad } from '../src/model/ring.js';

export function entryChecks() {
  checkScene(scene);
  const { samples } = replayFor('combined');
  const patch = { sceneId: scene.id, sceneVersion: scene.version, foldId: 'F03' };
  const scripted = landmarkStretch({ ...patch, sample: samples[0] }, { ...patch, sample: samples[60] });
  const { inputs } = ringCase;
  const doubled = { ...inputs, hoopStiffnessNPerM: inputs.hoopStiffnessNPerM * 2 };
  const quiet = passiveResponse({ ...inputs, insidePressurePa: inputs.outsidePressurePa });
  const pair = compareRings({ inputs }, { inputs: doubled });
  for (const [label, result, target] of [
    ['scripted hoop', scripted.hoopStretch, 0.8], ['scripted axis', scripted.axialStretch, 0.95],
    ['quiet', quiet.hoopStretch, 1], ['baseline', pair.baseline.hoopStretch, 10 / 9],
    ['doubled stiffness', pair.comparison.hoopStretch, 20 / 19],
  ]) {
    assert.ok(Math.abs(result - target) <= ringCase.ratioTolerance, `${label}: ${result} differs from ${target}`);
  }
  // Doubling p and K keeps q (and therefore the shape) unchanged. It is not a stiffness-only pair.
  const conflict = { inputs: { ...doubled, insidePressurePa: inputs.outsidePressurePa + 2 * pair.baseline.pressurePa } };
  assert.throws(() => compareRings({ inputs }, conflict), error => {
    conflict.rejection = error.message;
    return /Changed inputs: hoopStiffnessNPerM, insidePressurePa/.test(error.message);
  });
  return {
    scripted: { ...scripted, motion: 'combined', source: 'Intact M1 geometry, not a load measurement.' },
    fixture: ringCase, quiet, pair, conflict,
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(entryChecks(), null, 2));
}
