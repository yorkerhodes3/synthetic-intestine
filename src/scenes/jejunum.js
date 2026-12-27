export const layers = [
  {
    id: 'serosa', name: 'Serosa', color: '#e9ac9e',
    role: 'A thin outer covering. The mesenteric border marks the side attached to the mesentery.',
  },
  {
    id: 'longitudinal', name: 'Longitudinal muscle', color: '#a24850',
    role: 'Runs along the bowel. Its activation can shorten a segment between two landmarks.',
  },
  {
    id: 'circular', name: 'Circular muscle', color: '#d57964',
    role: 'Wraps around the bowel. Its activation can narrow the lumen. It does not extend into the ridge of a fold.',
  },
  {
    id: 'submucosa', name: 'Submucosa', color: '#edc990',
    role: 'Connective tissue supports the lining and extends into each fold beneath the mucosa.',
  },
  {
    id: 'mucosa', name: 'Mucosa', color: '#d96e70',
    role: 'The folded inner lining faces the lumen. Its thin muscularis mucosae is distinct from the main muscle coat.',
  },
];

export const scene = {
  id: 'jejunum-desk',
  version: '1.0',
  region: 'Proximal jejunum',
  duration: 6,
  fps: 20,
  length: 72,
  step: 0.5,
  radius: 14,
  thicknesses: [0.55, 0.95, 1.1, 0.92, 0.85],
  foldPitch: 5,
  foldHeight: 2.5,
  fluidLine: -5.8,
  landmarkSpan: 12,
  windowWidth: 20,
  ringWidth: 8,
  folds: [-20, -10, 0, 10, 20].map((position, i) => ({
    id: `F0${i + 1}`, name: `Fold 0${i + 1}`, position,
  })),
  provenance: {
    geometry: 'Synthetic dimensions in mm. Layer thicknesses enlarged for legibility, not a measurement of living tissue.',
    contents: 'Illustrative partial fill. The amber surface is a visual marker, not a calculated volume or flow.',
    landmarks: 'Five scripted focus positions and a pair of reference stations along the same material axis.',
    motion: 'A scripted six-second cycle. Neither the timing nor changes in shape predict muscle force.',
  },
};

export const replays = {
  combined: { name: 'Combined motion', radial: 0.20, axial: 0.05 },
  wave: { name: 'Undulating wave', radial: 0.20, axial: 0.05 },
  narrowing: { name: 'Narrowing only', radial: 0.20, axial: 0 },
  shortening: { name: 'Shortening only', radial: 0, axial: 0.05 },
  camera: { name: 'Camera only', radial: 0, axial: 0 },
};

export function checkScene(s) {
  const required = (valid, name) => {
    if (!valid) throw new Error(`Missing or invalid scene field: ${name}`);
  };
  for (const name of ['version', 'id', 'region']) required(s[name]?.trim(), name);
  for (const name of ['length', 'step', 'duration', 'fps', 'radius', 'foldPitch', 'foldHeight', 'landmarkSpan', 'windowWidth', 'ringWidth']) {
    required(Number.isFinite(s[name]) && s[name] > 0, name);
  }
  for (const key of ['geometry', 'contents', 'landmarks', 'motion']) {
    required(s.provenance?.[key]?.trim(), `provenance.${key}`);
  }
  required(Number.isInteger(s.duration * s.fps), 'fps');
  required(s.thicknesses?.length === layers.length && s.thicknesses.every(t => Number.isFinite(t) && t > 0), 'thicknesses');
  const bore = s.radius - s.thicknesses.reduce((a, b) => a + b) - s.foldHeight;
  required(Number.isFinite(s.fluidLine) && s.fluidLine < 0 && -s.fluidLine < bore, 'fluidLine');
  for (const key of ['length', 'landmarkSpan', 'windowWidth', 'ringWidth']) {
    required(Number.isInteger(s[key] / (2 * s.step)), `${key} / step`);
  }
  required(Array.isArray(s.folds) && s.folds.length > 0, 'folds');
  const ids = new Set();
  const positions = new Set();
  const margin = Math.max(s.landmarkSpan, s.windowWidth, s.ringWidth) / 2;
  for (const fold of s.folds) {
    required(typeof fold?.id === 'string' && fold.id.trim() && !ids.has(fold.id), 'fold.id');
    required(typeof fold.name === 'string' && fold.name.trim(), `${fold.id}.name`);
    required(Number.isFinite(fold.position) && !positions.has(fold.position)
      && Number.isInteger(fold.position / s.step) && Math.abs(fold.position) + margin < s.length / 2, `${fold.id}.position`);
    ids.add(fold.id);
    positions.add(fold.position);
  }
}
