import { lastFrame } from '../model/teaching.js';
import { MechanicsError } from '../model/ring.js';
import { cellAt, displaySample, segment, segmentPair, solveSegment } from '../model/segment.js';
import { scene } from '../scenes/jejunum.js';

const byId = id => document.getElementById(id);
const pressed = id => byId(id).getAttribute('aria-pressed') === 'true';
const press = (id, on) => byId(id).setAttribute('aria-pressed', String(on));
const metrics = [
  { name: 'Hoop stretch', unit: '×', digits: 4, read: cell => cell.hoopStretch, reference: 1 },
  { name: 'Axial stretch', unit: '×', digits: 4, read: (_, sample) => sample.axialStretch, reference: 1 },
  { name: 'Radius', unit: 'mm', digits: 2, read: cell => cell.radiusM * 1000 },
  { name: 'Pressure', unit: 'Pa', digits: 1, read: cell => cell.pressurePa },
  { name: 'Hoop tension', unit: 'N/m', digits: 3, read: cell => cell.tensionNPerM },
  { name: 'Axial tension', unit: 'N/m', digits: 3, read: (_, sample) => sample.axialTensionNPerM },
  { name: 'Liquid', unit: 'mL', digits: 3, read: cell => cell.liquidMl },
  { name: 'Free space', unit: 'mL', digits: 3, read: cell => cell.freeMl },
];

export function createMechanics(state, pause, refresh) {
  const cache = new Map();
  const metric = byId('metric');
  const mode = byId('mechanics');
  const chartScale = document.querySelector('.trace-scale');
  const body = byId('response-rows');
  let pair, pending, problem, lastSample, geometry;
  let active = false, side = 'baseline';

  for (const item of metrics) metric.add(new Option(`${item.name} (${item.unit})`, item.name));
  const selected = () => metrics[metric.selectedIndex];
  const valid = () => Boolean(pair && (!pair.failure || state.frame < pair.failure.fromFrame));
  const current = () => pair[side].samples[state.frame];
  const value = (item, sample) => item.read(cellAt(sample, state.fold), sample);
  const formatted = (item, sample) => value(item, sample).toFixed(item.digits);

  function showLayers(layers) {
    byId('mechanics-panel').hidden = layers;
    document.querySelector('.layers').hidden = !layers;
    document.querySelector('.teardown').hidden = !layers;
    press('layers-tab', layers);
    press('results-tab', !layers);
  }

  function selectRun(name) {
    side = name;
    press('baseline', side === 'baseline');
    press('comparison-run', side === 'comparison');
    byId('response-table').dataset.side = side;
    byId('mode-label').textContent = active
      ? `Calculated · ${side === 'baseline' ? 'Baseline' : 'Stiffer'}` : 'Scripted illustration';
  }

  function solve(inputs) {
    const key = JSON.stringify(inputs);
    if (!cache.has(key)) cache.set(key, solveSegment(inputs));
    return cache.get(key);
  }

  function calculate() {
    pending = null;
    const load = byId('load').value;
    const comparison = byId('comparison').value;
    if (!load || !comparison || !byId('liquid').value) {
      problem = 'Select a hoop stiffness, an applied load and an initial liquid state.';
      return refresh();
    }
    const inputs = {
      ...segment.inputs,
      insidePressurePa: load === 'quiet' ? segment.inputs.outsidePressurePa : segment.inputs.insidePressurePa,
      circular: pressed('circular'), longitudinal: pressed('longitudinal'),
      initialFill: byId('liquid').value === 'dry' ? 0 : segment.inputs.initialFill,
      missingFrame: load === 'missing' ? lastFrame / 2 : null,
    };
    const other = comparison === 'single' ? null : { ...inputs, hoopStiffnessNPerM: 2 * inputs.hoopStiffnessNPerM };
    if (comparison === 'conflict') other.insidePressurePa += 100;
    try {
      pair = segmentPair(inputs, other, solve);
    } catch (error) {
      if (!(error instanceof MechanicsError)) throw error;
      problem = error.message.replaceAll('hoopStiffnessNPerM', 'hoop stiffness').replaceAll('insidePressurePa', 'applied pressure');
    }
    refresh();
  }

  function queue() {
    if (!state.inspection.active) pause();
    cancelAnimationFrame(pending);
    pair = problem = null;
    if (byId('comparison').value !== 'pair') selectRun('baseline');
    // Paint the loading state before doing synchronous work, even on a slow phone.
    pending = requestAnimationFrame(() => { pending = requestAnimationFrame(calculate); });
    refresh();
  }

  mode.onclick = () => {
    if (!state.inspection.active) pause();
    active = !active;
    press('mechanics', active);
    mode.title = active ? 'Return to scripted illustration' : 'Compare calculated wall responses';
    document.body.classList.toggle('calculated', active);
    byId('inspector-tabs').hidden = byId('calculation-note').hidden = metric.hidden = !active;
    byId('motion').hidden = byId('teaching-readings').hidden = active;
    byId('calculated-readings').hidden = !active;
    showLayers(!active);
    selectRun('baseline');
    if (active) return queue();
    cancelAnimationFrame(pending);
    pending = pair = null;
    byId('run-notice').hidden = chartScale.hidden = true;
    refresh();
  };

  byId('results-tab').onclick = () => showLayers(false);
  byId('layers-tab').onclick = () => showLayers(true);
  byId('baseline').onclick = () => { selectRun('baseline'); refresh(); };
  byId('comparison-run').onclick = () => { selectRun('comparison'); refresh(); };
  for (const id of ['circular', 'longitudinal']) {
    byId(id).onclick = () => { press(id, !pressed(id)); queue(); };
  }
  byId('load').onchange = () => {
    if (byId('load').value === 'missing') state.frame = lastFrame / 2;
    queue();
  };
  byId('comparison').onchange = byId('liquid').onchange = queue;
  metric.onchange = refresh;
  byId('reset-mechanics').onclick = byId('run-reset').onclick = () => {
    pause();
    for (const id of ['comparison', 'load', 'liquid', 'metric']) byId(id).selectedIndex = 0;
    press('circular', false);
    press('longitudinal', false);
    selectRun('baseline');
    showLayers(false);
    state.frame = 0;
    queue();
  };

  function plot() {
    const svg = byId('trace');
    svg.replaceChildren();
    chartScale.hidden = true;
    if (!pair) return;
    const count = pair.failure?.fromFrame ?? lastFrame + 1;
    if (!count) return;
    const item = selected();
    const values = run => run.samples.slice(0, count).map(sample => value(item, sample));
    const a = values(pair.baseline), b = pair.comparison ? values(pair.comparison) : [];
    const low = Math.min(...a, ...b, item.reference ?? a[0]);
    const high = Math.max(...a, ...b, item.reference ?? a[0]);
    const step = 10 ** -item.digits;
    const padding = Math.max(step * 2, (high - low) * 0.08);
    const min = Math.max(0, low - padding), max = high + padding;
    byId('trace-max').textContent = max.toFixed(item.digits);
    byId('trace-min').textContent = min.toFixed(item.digits);
    chartScale.hidden = false;
    const x = i => 600 * i / lastFrame;
    const y = n => 60 - 55 * (n - min) / (max - min);
    const line = data => data.map((n, i) => `${i ? 'L' : 'M'}${x(i)},${y(n)}`).join(' ');
    svg.innerHTML = `
      <path stroke="#d7e1df" stroke-dasharray="3 3" d="M0 5H600 M0 60H600"/>
      ${item.reference ? `<path stroke="#acbab6" d="M0 ${y(item.reference)}H600"/>` : ''}
      ${pair.failure ? `<rect x="${x(count)}" width="${600 - x(count)}" height="64" fill="#fae7d9"/>` : ''}
      <path d="${line(a)}" stroke="#0b7c6b" stroke-width="2.5" fill="none"/>
      ${b.length ? `<path d="${line(b)}" stroke="#b45c30" stroke-width="2" stroke-dasharray="5 3" fill="none"/>` : ''}`;
  }

  function pocketStrip(sample, cell) {
    const cells = sample.cells;
    const columns = cells.map((c, i) => {
      const h = c.fill * 30;
      return `<rect x="${i * 8}" y="${31 - h}" width="7" height="${h}" fill="${cell === c ? '#06695e' : '#ce873b'}"/>`;
    });
    const strip = byId('pocket-profile');
    strip.setAttribute('viewBox', `0 0 ${cells.length * 8} 32`);
    strip.innerHTML = `${columns.join('')}<rect x="${cells.indexOf(cell) * 8}" y="1" width="7" height="30" stroke="#06695e" fill="none"/>`;
    byId('fill-label').textContent = `${state.fold} · ${cell.fill ? `${(cell.fill * 100).toFixed(1)}% full` : 'Dry'}`;
    byId('total-volume').textContent = `${sample.totalMl.toFixed(3)} mL total`;
  }

  function render() {
    const haveData = valid();
    const second = Boolean(pair?.comparison);
    byId('run-notice').hidden = haveData;
    byId('response-table').hidden = byId('pocket').hidden = !haveData;
    byId('comparison-run').parentElement.hidden = byId('other-reading').hidden = !second;
    if (!haveData) {
      if (!pending) pause();
      byId('record-text').value = '';
      byId('annotations').replaceChildren();
      const gap = pair?.failure;
      const title = pending ? 'Calculating ring responses…' : gap ? 'Unknown interval' : 'Comparison blocked';
      const reason = gap
        ? `${gap.reason} at ${gap.time.toFixed(2)} s. Liquid history unknown through ${scene.duration.toFixed(2)} s. Rewind to a valid sample or reset.`
        : problem || 'Solving the selected inputs on a shared clock.';
      byId('run-status').textContent = title;
      byId('run-reason').textContent = reason;
      byId('run-reset').hidden = Boolean(pending);
      body.replaceChildren();
      byId('pocket-profile').replaceChildren();
      for (const id of ['circular-value', 'longitudinal-value', 'baseline-value', 'comparison-value', 'fill-label', 'total-volume']) {
        byId(id).textContent = '—';
      }
      byId('applied').textContent = pending ? 'Calculating…' : 'Pressure and liquid state unknown';
      return `${title}. ${reason}`;
    }
    const a = pair.baseline.samples[state.frame], b = pair.comparison?.samples[state.frame];
    const sample = current(), cell = cellAt(sample, state.fold);
    for (const [key, n] of [['circular', cell.circularNPerM], ['longitudinal', sample.longitudinalNPerM]]) {
      byId(`${key}-value`).textContent = pressed(key) ? `${n.toFixed(2)} N/m` : 'Off';
    }
    byId('applied').textContent = `Applied pressure: ${sample.drivePa.toFixed(1)} Pa`;
    const item = selected();
    body.innerHTML = metrics.map(m => `<tr${m === item ? ' class="plotted"' : ''}>
      <th scope="row">${m.name} <span>${m.unit}</span></th><td>${formatted(m, a)}</td>${b ? `<td>${formatted(m, b)}</td>` : ''}</tr>`).join('');
    pocketStrip(sample, cell);
    const first = `${formatted(item, a)} ${item.unit}`, other = b ? `${formatted(item, b)} ${item.unit}` : '';
    byId('baseline-value').textContent = first;
    byId('comparison-value').textContent = other;
    return `${item.name}: baseline ${first}${b ? `, stiffer ${other}` : ''}. Showing ${side === 'baseline' ? 'baseline' : 'stiffer'} in 3D.`;
  }

  function observation() {
    const sample = current(), cell = cellAt(sample, state.fold);
    const input = pair.baseline.inputs;
    return [
      `Calculated example · ${segment.id} v${segment.version} · no capsule`,
      `Showing ${side === 'baseline' ? 'baseline' : 'stiffer'} · trace: ${selected().name}`,
      `Peak applied pressure ${input.insidePressurePa - input.outsidePressurePa} Pa · outside ${input.outsidePressurePa} Pa · initial fill ${100 * input.initialFill}%`,
      `Imposed: circular ${input.circular ? 'on' : 'off'} (${cell.circularNPerM.toFixed(2)} N/m), longitudinal ${input.longitudinal ? 'on' : 'off'} (${sample.longitudinalNPerM.toFixed(2)} N/m)`,
      `Applied now ${sample.drivePa.toFixed(1)} Pa · total liquid ${sample.totalMl.toFixed(3)} mL`,
      pair.change ? `One change: hoop stiffness ${pair.change.from} to ${pair.change.to} N/m` : 'Baseline only · hoop stiffness 10 N/m',
      ...metrics.map(m => `${m.name} (${m.unit}): baseline ${formatted(m, pair.baseline.samples[state.frame])}`
        + (pair.comparison ? ` · stiffer ${formatted(m, pair.comparison.samples[state.frame])}` : '')),
      ...(pair.failure ? [`Invalid from ${pair.failure.time.toFixed(2)} s: ${pair.failure.reason}`] : []),
      'Assumptions: effective thin rings, 10 mm reference radius, sealed liquid ends, 5 N/m axial restraint. Folded display is schematic.',
      'Unknown: layer strength and tissue failure. Capsule contact: not applicable.',
    ];
  }

  return {
    get active() { return active; },
    get loading() { return Boolean(pending); },
    get available() { return !active || Boolean(pair && pair.failure?.fromFrame !== 0); },
    get valid() { return !active || valid(); },
    cancel() { cancelAnimationFrame(pending); pending = null; },
    geometry() {
      if (!valid()) return null;
      const sample = current();
      if (lastSample !== sample) {
        geometry = displaySample(sample);
        lastSample = sample;
      }
      return geometry;
    },
    plot, render, observation, showLayers,
  };
}
