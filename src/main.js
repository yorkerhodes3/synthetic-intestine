import {
  Activity, ArrowLeft, ArrowRight, BookOpen, Box, ChartColumn, ChevronDown, ChevronLeft, ChevronRight, Circle, CircleDot,
  CircleHelp, Clipboard, Columns2, Copy, Download, Eye, EyeOff, Focus, Layers, Layers2, LocateFixed, Maximize, Microscope, Minimize, Minus,
  PanelTopOpen, Pause, Play, Plus, RectangleHorizontal, Repeat, RotateCcw, Route, Scan, ScanLine, SkipBack, SkipForward,
  SquareDashed, StepBack, StepForward, Tags, Undo2, X, createIcons,
} from 'lucide';
import { checkScene, layers, replays, scene } from './scenes/jejunum.js';
import { changeStage, intactView, lastFrame, replayFor, sectionAt } from './model/teaching.js';
import { createMechanics } from './views/mechanics.js';
import { createMethod } from './views/method.js';
import { createJourney } from './views/journey.js';
import { createMicroscopy } from './views/microscopy.js';
import { cameraSection, createViewport } from './views/viewport.js';

const byId = id => document.getElementById(id);
const canvas = byId('anatomy');
const modelPanel = document.querySelector('.viewport');
const fullScreen = byId('fullscreen');
const badge = document.querySelector('.badge');
const touchScreen = matchMedia('(pointer: coarse)');
const viewButtons = [...document.querySelectorAll('[data-view]')];
const list = byId('layer-list');
const state = {
  view: 'outside', fold: 'F03', motion: 'combined', frame: 30,
  playing: false, loop: true, labels: true, outlineVisible: false, focus: 0,
  zoom: 1, yaw: 0, pitch: 0, stage: intactView(), visible: layers.map(() => true),
  inspection: { active: false, playing: false, overview: 'outside', distance: 0, lens: 'guided', cone: false, zoom: 1, yaw: 0, pitch: 0 },
};
const setPressed = (element, on) => element.setAttribute('aria-pressed', String(on));
const clamp = (n, lo, hi) => Math.max(lo, Math.min(n, hi));
const fixed = n => n.toFixed(1);
const activeFold = () => scene.folds.find(f => f.id === state.fold);
const activeView = () => viewButtons.find(button => button.dataset.view === state.view).textContent;
const through = () => state.inspection.active && state.view === 'lumen';
const cameraControls = () => through() ? state.inspection : state;
const visibleLayers = () => layers.filter((_, i) => state.visible[i]);
const mechanics = createMechanics(state, pause, () => { updateTrace(); redraw(); });
const journey = createJourney(state, { pause, togglePlayback, schedule, redraw, drawScene, valid: () => mechanics.valid });
const openMicroscope = createMicroscopy();
const atFrame = () => mechanics.active ? mechanics.geometry() : replayFor(state.motion).samples[state.frame];
const trace = () => replayFor(state.motion).traces.get(state.fold);
let viewport, animation, lastTick, fraction, transition, pixelsPerMm = 1, cameraRoll = 0;

for (const [i, layer] of layers.entries()) {
  const row = document.createElement('div');
  row.className = 'layer-row';
  row.innerHTML = `<button class="layer" data-layer="${i}">
    <span class="swatch" style="--layer:${layer.color}"></span>${layer.name}</button>
    <button class="icon" data-eye="${i}"><i data-lucide="eye"></i><i data-lucide="eye-off"></i></button>`;
  list.append(row);
}
for (const [id, replay] of Object.entries(replays)) byId('motion').add(new Option(replay.name, id));
byId('map-thumb').append(document.querySelector('.map-body svg').cloneNode(true));
byId('time').max = lastFrame;
createIcons({ icons: {
  Activity, ArrowLeft, ArrowRight, BookOpen, Box, ChartColumn, ChevronDown, ChevronLeft, ChevronRight, Circle, CircleDot,
  CircleHelp, Clipboard, Columns2, Copy, Download, Eye, EyeOff, Focus, Layers, Layers2, LocateFixed, Maximize, Microscope, Minimize, Minus,
  PanelTopOpen, Pause, Play, Plus, RectangleHorizontal, Repeat, RotateCcw, Route, Scan, ScanLine, SkipBack, SkipForward,
  SquareDashed, StepBack, StepForward, Tags, Undo2, X,
} });

function showWarning(message = '') {
  byId('view-warning').textContent = message;
  byId('view-warning').hidden = !message;
}

function updateTrace() {
  if (mechanics.active) return mechanics.plot();
  const series = trace();
  function line(key) {
    return series.map((d, i) => `${i === 0 ? 'M' : 'L'}${600 * i / lastFrame},${60 - d[key] * 2.75}`).join(' ');
  }
  byId('trace').innerHTML = `
    <defs><linearGradient id="under-curve" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#199785" stop-opacity=".15"/><stop offset="1" stop-color="#199785" stop-opacity=".015"/>
    </linearGradient></defs>
    <path stroke="#d7e1df" stroke-width="1" stroke-dasharray="2 3" d="M0 5H600 M0 32.5H600 M0 60H600"/>
    <path stroke="#e1e9e6" stroke-width="1" d="M0 0V60 M100 0V60 M200 0V60 M300 0V60 M400 0V60 M500 0V60 M600 0V60"/>
    <path d="${line('narrowing')} V60 H0 Z" fill="url(#under-curve)"/>
    <path d="${line('narrowing')}" stroke="#0b7c6b" stroke-width="2" fill="none"/>
    <path d="${line('shortening')}" stroke="#c06338" stroke-width="2" stroke-dasharray="5 3" fill="none"/>`;
}

function drawScene(display = state) {
  if (!viewport || !mechanics.valid) return;
  const scale = viewport.draw(display, atFrame());
  if (!scale) return;
  pixelsPerMm = scale.pixelsPerMm;
  cameraRoll = scale.roll;
  const maxBarPx = Math.min(120, scale.width / 5);
  const mm = 10 * pixelsPerMm <= maxBarPx ? 10 : 5 * pixelsPerMm <= maxBarPx ? 5 : 2;
  byId('scale-bar').hidden = scale.perspective;
  byId('scale-bar').style.width = `${pixelsPerMm * mm}px`;
  byId('scale-label').textContent = scale.perspective ? scale.opening || 'Perspective view' : `${mm} mm${mechanics.active ? ' schematic' : ''}`;
  byId('direction').hidden = scale.perspective || state.view === 'cross';
  byId('direction').querySelector('svg').style.transform = `rotate(${scale.direction}rad)`;
}

function renderFrame() {
  cancelAnimationFrame(transition);
  byId('scene').setAttribute('aria-busy', String(mechanics.loading));
  modelPanel.classList.toggle('no-sample', !mechanics.valid);
  byId('play').disabled = !mechanics.valid;
  document.querySelector('[data-dialog="record"]').disabled = !mechanics.valid;
  byId('time').disabled = byId('rewind').disabled = !mechanics.available;
  const instant = `${(state.frame / scene.fps).toFixed(2)} s`;
  byId('time').value = state.frame;
  document.querySelector('.chart').style.setProperty('--progress', `${state.frame * 100 / lastFrame}%`);
  byId('instant').textContent = instant;
  byId('previous-frame').disabled = !mechanics.available || state.frame === 0;
  byId('next-frame').disabled = !mechanics.available || state.frame === lastFrame;
  journey.sync();
  let description;
  if (mechanics.active) {
    description = mechanics.render();
    byId('time').setAttribute('aria-valuetext', `${instant}, ${description}`);
  } else {
    const reading = trace()[state.frame];
    byId('time').setAttribute('aria-valuetext', `${instant}, narrowing ${fixed(reading.narrowing)}%, shortening ${fixed(reading.shortening)}%`);
    byId('narrowing').textContent = `${fixed(reading.narrowing)}%`;
    byId('shortening').textContent = `${fixed(reading.shortening)}%`;
    byId('circumference').textContent = `${fixed(reading.circumference)} mm`;
    byId('span').textContent = `${fixed(reading.span)} mm`;
    description = `Outer circumference ${fixed(reading.circumference)} mm, axial span ${fixed(reading.span)} mm.`;
  }
  const camera = state.inspection.active ? (through() ? ' Looking through camera.' : ' Camera inset active.') : '';
  byId('canvas-summary').textContent = `${activeView()}, ${activeFold().name} at ${instant}. ${description} ${byId('level-label').textContent}.${camera}`;
  drawScene();
}

function inspector() {
  const { focus, stage, visible } = state;
  const lift = stage.path === 'lift';
  for (const [i, row] of [...list.children].entries()) {
    row.classList.toggle('selected', i === focus);
    row.classList.toggle('off', !visible[i]);
    setPressed(row.querySelector('.layer'), i === focus);
    const eye = row.querySelector('.icon');
    eye.title = `${visible[i] ? 'Hide' : 'Show'} ${layers[i].name}`;
    eye.setAttribute('aria-label', eye.title);
  }
  byId('layer-name').textContent = layers[focus].name;
  byId('layer-role').textContent = layers[focus].role;
  const neighbors = [layers[focus - 1]?.name ?? 'Outside', layers[focus + 1]?.name ?? 'Lumen'];
  byId('neighbors').textContent = `Between: ${neighbors.join(' / ')}`;
  byId('isolate').querySelector('span').textContent = visibleLayers().length === 1 ? 'Show all' : 'Isolate';
  byId('restore').disabled = visible.every(Boolean);
  byId('reassemble').disabled = !stage.step;
  byId('level').max = lift ? layers.length : layers.length - 1;
  byId('level').value = stage.step;
  byId('back').disabled = !stage.step;
  byId('next').disabled = stage.step === Number(byId('level').max);
  const label = stage.path === 'intact' ? 'Intact wall'
    : lift ? (stage.step === 1 ? 'Lifted section' : `Separation · ${(stage.step - 1) * 25}%`)
      : `${stage.step} of 4 · ${layers[stage.step].name} exposed`;
  byId('level-label').textContent = label;
  byId('level').setAttribute('aria-valuetext', label);
  setPressed(byId('peel'), stage.path === 'peel');
  setPressed(byId('lift'), lift && stage.step === 1);
  setPressed(byId('explode'), lift && stage.step > 1);
  setPressed(byId('window'), stage.shape === 'window');
  setPressed(byId('ring'), stage.shape === 'ring');
  byId('move-controls').hidden = !lift || state.view !== 'outside';
  byId('inspect-note').hidden = !byId('move-controls').hidden;
  for (const key of ['dx', 'dy', 'turn']) byId(key).value = stage[key];
  setPressed(byId('labels'), state.labels);
  setPressed(byId('outline'), state.outlineVisible);
  byId('outline').querySelector('span').textContent = state.outlineVisible ? 'On' : 'Off';
  for (const button of viewButtons) setPressed(button, state.view === button.dataset.view);
  modelPanel.dataset.projection = state.view;
  byId('scene-state').textContent = state.view === 'outside' ? 'Illustrative spacing'
    : state.view === 'cross' ? 'Reference slice · teardown in Exterior' : 'Display cut · measurements intact';
  byId('scene-state').hidden = !stage.step;
  byId('turn-hint').textContent = touchScreen.matches ? 'Use Turn to rotate' : 'Shift-drag to turn';
  byId('gesture').textContent = touchScreen.matches ? 'Drag to rotate · Pinch to zoom'
    : lift && state.view === 'outside' ? 'Drag piece to move · Shift-drag to turn' : 'Drag to rotate · Scroll to zoom';
}

function redraw() {
  inspector();
  renderFrame();
}

function pauseTissue() {
  state.playing = false;
  byId('play').setAttribute('aria-label', 'Play');
  journey.playbackLabels();
}

function pause() {
  pauseTissue();
  journey.stop();
  cancelAnimationFrame(animation);
  animation = null;
}

// Independent cursors, one draw: both cameras must see the very same tissue sample.
function tick(now) {
  // Hold both cursors while changing calculated inputs. A failed solve stops both.
  const seconds = Math.max(0, now - lastTick) / 1000;
  lastTick = now;
  const moving = state.inspection.playing && !mechanics.loading;
  const previous = state.frame;
  if (moving) journey.advance(Math.min(seconds, 0.1));
  if (state.playing && !mechanics.loading) {
    fraction += seconds * scene.fps * Number(byId('speed').value);
    if (fraction >= lastFrame) {
      if (state.loop) fraction %= lastFrame;
      else {
        fraction = lastFrame;
        pauseTissue();
      }
    }
    state.frame = Math.floor(fraction);
  }
  if (previous !== state.frame) renderFrame();
  else if (moving) drawScene();
  animation = state.playing || state.inspection.playing ? requestAnimationFrame(tick) : null;
}

function schedule() {
  if (animation != null) return;
  lastTick = performance.now();
  animation = requestAnimationFrame(tick);
}

function togglePlayback() {
  if (state.playing) return pauseTissue();
  if (!viewport || !mechanics.valid) return;
  state.playing = true;
  if (state.frame === lastFrame) state.frame = 0;
  byId('play').setAttribute('aria-label', 'Pause');
  journey.playbackLabels();
  fraction = state.frame;
  renderFrame();
  schedule();
}

function seek(frame) {
  pauseTissue();
  state.frame = clamp(frame, 0, lastFrame);
  renderFrame();
}
byId('play').onclick = togglePlayback;
byId('loop').onclick = () => {
  state.loop = !state.loop;
  setPressed(byId('loop'), state.loop);
};
byId('rewind').onclick = () => seek(0);
byId('previous-frame').onclick = () => seek(state.frame - 1);
byId('next-frame').onclick = () => seek(state.frame + 1);
byId('time').oninput = e => seek(e.target.valueAsNumber);
byId('motion').onchange = e => {
  if (!state.inspection.active) pauseTissue();
  state.motion = e.target.value;
  updateTrace();
  renderFrame();
};
function track(id) {
  if (!state.inspection.active) pauseTissue();
  try {
    sectionAt(id, state.stage.shape);
  } catch (error) {
    byId('fold').value = state.fold;
    showWarning(error.message);
    return;
  }
  showWarning();
  byId('fold').value = state.fold = id;
  updateTrace();
  renderFrame();
}
byId('fold').onchange = e => track(e.target.value);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

function expandModel(expanded) {
  document.body.classList.toggle('full-screen', expanded);
  const label = expanded ? 'Exit full screen' : 'Full screen';
  fullScreen.setAttribute('aria-label', label);
  fullScreen.querySelector('span').textContent = label;
  fullScreen.title = expanded && !document.fullscreenElement
    ? 'Browser full screen unavailable. Exit expanded window view (Esc)' : label;

  // Keep playback and the evidence label available while the inspector is hidden.
  byId(expanded ? 'labels' : 'next-frame').before(byId('play'));
  if (expanded) document.querySelector('.views').before(badge);
  else document.querySelector('.mast nav').prepend(badge);
}

function exitFullScreen() {
  if (document.fullscreenElement !== modelPanel) return expandModel(false);
  document.exitFullscreen().catch(error => {
    console.error('Could not exit full screen.', error);
    fullScreen.title = 'Could not exit full screen. Press Escape to return to the desk.';
  });
}

fullScreen.onclick = () => {
  if (document.body.classList.contains('full-screen')) return exitFullScreen();
  if (!document.fullscreenEnabled) return expandModel(true);
  modelPanel.requestFullscreen().catch(error => {
    console.warn('Full screen unavailable. Expanding within the window instead.', error);
    expandModel(true);
  });
};
document.addEventListener('fullscreenchange', () => expandModel(document.fullscreenElement === modelPanel));
document.addEventListener('keydown', e => {
  if (e.repeat || document.querySelector('dialog[open]')) return;
  if (!byId('method').hidden) {
    if (e.key === 'Escape') byId('method-back').click();
    return;
  }
  if (e.key === 'Escape' && document.body.classList.contains('full-screen')) exitFullScreen();
  else if (e.key === 'Escape' && through()) journey.returnToOverview();
  else if (e.key === 'Escape' && state.inspection.active) journey.exit();
  if (e.code === 'Space' && (e.target === canvas || e.target === document.body)) {
    e.preventDefault();
    if (through()) journey.toggle();
    else togglePlayback();
  }
});

function restoreCamera(target = cameraControls()) {
  Object.assign(target, { zoom: 1, yaw: 0, pitch: 0 });
}
function changeView(name) {
  if (state.inspection.active && name === 'lumen') return journey.lookThrough();
  state.view = name;
  restoreCamera(state);
  redraw();
}
for (const button of viewButtons) button.onclick = () => changeView(button.dataset.view);

function selectLayer(i) {
  showWarning();
  if (mechanics.active) mechanics.showLayers(true);
  state.focus = i;
  state.visible[i] = true;
  redraw();
}
function showAll() {
  state.visible.fill(true);
  showWarning();
  redraw();
}
list.onclick = e => {
  const button = e.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-layer')) return selectLayer(Number(button.dataset.layer));
  const i = Number(button.dataset.eye);
  if (state.visible[i] && visibleLayers().length === 1) {
    return showWarning('At least one layer must stay visible. Choose Show all to restore the wall.');
  }
  state.visible[i] = !state.visible[i];
  if (!state.visible[state.focus]) state.focus = state.visible.indexOf(true);
  showWarning();
  redraw();
};
byId('restore').onclick = showAll;
byId('isolate').onclick = () => {
  if (visibleLayers().length === 1) return showAll();
  state.visible = layers.map((_, i) => i === state.focus);
  showWarning();
  redraw();
};
function selectAnnotation(target) {
  const fold = target.closest('[data-fold]');
  if (fold) return track(fold.dataset.fold);
  const tag = target.closest('[data-pick]');
  if (tag) selectLayer(Number(tag.dataset.pick));
}
byId('annotations').onclick = e => selectAnnotation(e.target);

function inspect(path, step, shape, animate = true) {
  if (!state.inspection.active) pauseTissue();
  const previous = state.stage;
  const next = changeStage(state.stage, path, step, shape);
  try {
    sectionAt(state.fold, next.shape);
  } catch (error) {
    showWarning(error.message);
    return;
  }
  if (state.view !== 'outside') restoreCamera(state);
  state.view = 'outside';
  state.stage = next;
  if (path === 'peel') state.focus = step;
  state.visible.fill(true);
  showWarning();
  inspector();
  cancelAnimationFrame(transition);
  const switchPath = previous.step && next.step && (previous.path !== path || previous.shape !== next.shape);
  if (!mechanics.valid || state.playing || state.inspection.playing || !animate || switchPath
    || previous.step === step || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return renderFrame();
  }
  // Interpolate only the display; a time step or another command settles it immediately.
  byId('scene').setAttribute('aria-busy', 'true');
  const moving = step ? next : previous;
  const start = performance.now();
  const duration = 270 + 50 * Math.abs(step - previous.step);
  function advance(now) {
    const p = clamp((now - start) / duration, 0, 1);
    if (p >= 1) return renderFrame();
    const amount = previous.step + (step - previous.step) * p * p * (3 - 2 * p);
    drawScene({ ...state, stage: { ...moving, step: amount } });
    transition = requestAnimationFrame(advance);
  }
  transition = requestAnimationFrame(advance);
}
byId('peel').onclick = () => inspect('peel', 1);
byId('lift').onclick = () => inspect('lift', 1);
byId('explode').onclick = () => inspect('lift', layers.length);
byId('reassemble').onclick = () => inspect('peel', 0);
for (const shape of ['window', 'ring']) {
  byId(shape).onclick = () => inspect('lift', state.stage.path === 'lift' ? state.stage.step : 1, shape);
}
const stageTo = (step, animate) => inspect(state.stage.path === 'lift' ? 'lift' : 'peel', step, state.stage.shape, animate);
byId('level').oninput = e => stageTo(e.target.valueAsNumber, false);
byId('back').onclick = () => stageTo(state.stage.step - 1);
byId('next').onclick = () => stageTo(state.stage.step + 1);
for (const key of ['dx', 'dy', 'turn']) {
  const input = byId(key);
  input.oninput = () => {
    if (!input.validity.valid || !Number.isFinite(input.valueAsNumber)) {
      return showWarning(`Enter a whole number from ${input.min} to ${input.max}. The last valid view is retained.`);
    }
    showWarning();
    state.stage[key] = input.valueAsNumber;
    renderFrame();
  };
  input.onblur = () => { input.value = state.stage[key]; showWarning(); };
}
byId('reset-piece').onclick = () => {
  Object.assign(state.stage, { dx: 0, dy: 0, turn: 0 });
  redraw();
};

function zoom(factor, start = cameraControls().zoom) {
  if (touchScreen.matches) byId('gesture').hidden = true;
  cameraControls().zoom = clamp(start * factor, 0.65, 2.45);
  renderFrame();
}
function orbit(yaw, pitch) {
  if (touchScreen.matches) byId('gesture').hidden = true;
  const controls = cameraControls();
  const limit = state.view === 'cross' ? 0.83 : state.view === 'lumen' && !through() ? 0.98 : Math.PI;
  controls.yaw = limit === Math.PI ? yaw : clamp(yaw, -limit, limit);
  controls.pitch = clamp(pitch, -0.95, 0.95);
  renderFrame();
}
byId('zoom-in').onclick = () => zoom(1.18);
byId('zoom-out').onclick = () => zoom(1 / 1.18);
byId('home').onclick = () => { restoreCamera(); renderFrame(); };
byId('labels').onclick = () => { state.labels = !state.labels; redraw(); };
byId('outline').onclick = () => { state.outlineVisible = !state.outlineVisible; redraw(); };
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  zoom(Math.exp(-e.deltaY * 0.001));
}, { passive: false });
canvas.onkeydown = e => {
  const { yaw, pitch } = cameraControls();
  const action = {
    ArrowRight: () => orbit(yaw - 0.13, pitch), ArrowLeft: () => orbit(yaw + 0.13, pitch),
    ArrowUp: () => orbit(yaw, pitch + 0.1), ArrowDown: () => orbit(yaw, pitch - 0.1),
    Home: () => byId('home').click(), '+': () => zoom(1.18), '-': () => zoom(1 / 1.18),
  }[e.key];
  if (action) {
    e.preventDefault();
    action();
  }
};
const fingers = new Map();
let drag, pinch;
function fingerDistance() {
  const [a, b] = fingers.values();
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}
byId('scene').onpointerdown = e => {
  if (e.button || !viewport || !mechanics.valid) return;
  const marker = Boolean(e.target.closest('[data-camera]'));
  const touch = e.pointerType === 'touch';
  if (!touch && (!e.isPrimary || (!marker && e.target !== canvas) || fingers.size)) return;
  if (marker) journey.stop();
  // Capture on the stable canvas even when a finger starts on a redrawn SVG label.
  canvas.setPointerCapture(e.pointerId);
  if (touch) {
    fingers.set(e.pointerId, e);
    if (fingers.size > 1) {
      drag = null;
      pinch = fingers.size === 2 ? { distance: fingerDistance(), zoom: cameraControls().zoom } : null;
      return;
    }
  }
  drag = {
    id: e.pointerId, x: e.clientX, y: e.clientY, yaw: cameraControls().yaw, pitch: cameraControls().pitch, marker,
    piece: { ...state.stage }, turn: e.shiftKey, moved: false,
    target: e.target, hit: e.target === canvas ? viewport.pick(e) : null,
  };
};
canvas.onpointermove = e => {
  if (!viewport || !mechanics.valid) return;
  if (fingers.has(e.pointerId)) {
    fingers.set(e.pointerId, e);
    if (pinch) {
      const distance = fingerDistance();
      if (!pinch.distance) pinch.distance = distance;
      else zoom(distance / pinch.distance, pinch.zoom);
      return;
    }
  }
  if (drag?.id !== e.pointerId || !canvas.hasPointerCapture(e.pointerId)) return;
  const x = e.clientX - drag.x, y = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(x, y) < 3) return;
  drag.moved = true;
  if (drag.marker) {
    journey.seek(viewport.distanceAt(e, atFrame(), state.inspection));
  } else if (drag.hit?.lifted) {
    if (drag.turn) state.stage.turn = clamp(drag.piece.turn + Math.round(x), -180, 180);
    else {
      state.stage.dx = clamp(drag.piece.dx + Math.round(x / pixelsPerMm), -18, 18);
      state.stage.dy = clamp(drag.piece.dy - Math.round(y / pixelsPerMm), -12, 12);
    }
    redraw();
  } else {
    const c = Math.cos(cameraRoll), s = Math.sin(cameraRoll);
    orbit(drag.yaw - (x * c + y * s) * 0.008, drag.pitch + (y * c - x * s) * 0.008);
  }
};
function releasePointer(e) {
  if (fingers.delete(e.pointerId)) pinch = null;
  if (drag?.id === e.pointerId) drag = null;
}
canvas.onpointerup = e => {
  if (drag?.id === e.pointerId && !drag.moved && canvas.hasPointerCapture(e.pointerId)) {
    if (drag.target !== canvas) selectAnnotation(drag.target);
    else if (drag.hit?.layer != null) selectLayer(drag.hit.layer);
  }
  releasePointer(e);
};
canvas.onpointercancel = canvas.onlostpointercapture = releasePointer;

function observation() {
  const { frame, fold, motion, stage, zoom, pitch, yaw } = state;
  const header = [
    `${scene.region} · ${scene.id} v${scene.version}`,
    ...(mechanics.active ? [] : [`Scripted illustration · ${replays[motion].name} · no capsule`]),
    `${fold} · frame ${frame}/${lastFrame} · ${atFrame().time.toFixed(2)} s`,
    `View: ${activeView()} · labels ${state.labels ? 'on' : 'off'} · cutout outline ${state.outlineVisible ? 'on' : 'off'}`,
    `Zoom ${zoom.toFixed(3)} · camera offsets (rad) ${yaw.toFixed(3)}, ${pitch.toFixed(3)}`,
    ...(state.inspection.active ? [
      `Camera path: ${state.inspection.lens} · ${state.inspection.distance.toFixed(1)} mm from the route start on the reference axis`,
      `Camera surface: ${cameraSection(state).opening || 'Uncut tube'} · display only; measurements use intact geometry.`,
      `Inspection: ${through() ? 'look through' : 'inset'} · view cone ${state.inspection.cone ? 'on' : 'off'} · speed ${byId('fly-speed').value}×`,
      `Lens zoom ${state.inspection.zoom.toFixed(3)} · offsets (rad) ${state.inspection.yaw.toFixed(3)}, ${state.inspection.pitch.toFixed(3)}`,
      'Synthetic fly-through, not capsule motion. Measurements belong to the selected fold, not the camera.',
    ] : []),
    `Layers: ${visibleLayers().map(l => l.name).join(', ')}`,
    `Focus: ${layers[state.focus].name}`,
    `Teardown: ${stage.path} · step ${stage.step}`,
    ...(stage.path === 'lift' ? [`${stage.shape} · view offsets ${stage.dx}, ${stage.dy} mm · turn ${stage.turn}°`] : []),
  ];
  if (mechanics.active) return [...header, '', ...mechanics.observation()].join('\n');
  const { circumference, span, narrowing, shortening } = trace()[frame];
  return [
    ...header,
    '', 'Calculated from intact geometry relative to frame 0:',
    `Circumference ${fixed(circumference)} mm · narrowing ${fixed(narrowing)}%`,
    `Axial span ${fixed(span)} mm · shortening ${fixed(shortening)}%`,
    '', 'Assumptions: synthetic dimensions and motion, illustrative partial fill.',
    'Unknown: muscle force and wall strength. Contact load: not applicable.',
  ].join('\n');
}
for (const button of document.querySelectorAll('[data-dialog]')) {
  button.onclick = () => {
    pause();
    if (button.dataset.dialog === 'microscope') openMicroscope(activeFold()?.name ?? 'the synthetic segment');
    if (button.dataset.dialog === 'record') {
      byId('record-text').value = observation();
      byId('copy-status').textContent = '';
    }
    byId(button.dataset.dialog).showModal();
  };
}
for (const button of document.querySelectorAll('dialog .close')) {
  button.onclick = () => button.closest('dialog').close();
}
byId('copy-record').onclick = async () => {
  const field = byId('record-text');
  try {
    await navigator.clipboard.writeText(field.value);
    byId('copy-status').textContent = 'Observation copied.';
  } catch {
    field.select();
    byId('copy-status').textContent = 'Clipboard unavailable. Use Ctrl+C to copy the selected text.';
  }
};

function unavailable(reason) {
  if (document.body.classList.contains('full-screen')) exitFullScreen();
  pause();
  mechanics.cancel();
  cancelAnimationFrame(transition);
  byId('scene').setAttribute('aria-busy', 'false');
  viewport = null;
  byId('flight').hidden = true;
  byId('mechanics').disabled = true;
  byId('run-notice').hidden = true;
  byId('scene-state').hidden = true;
  byId('scene-error').hidden = false;
  byId('scene-error').querySelector('p').textContent = reason;
  for (const el of document.querySelectorAll('.desk button:not([data-dialog], #retry), .desk input, .desk select, [data-dialog="record"]')) {
    el.disabled = true;
  }
  canvas.hidden = byId('annotations').hidden = true;
  document.querySelector('.scene-foot').hidden = true;
  document.querySelector('.timeline').hidden = true;
  byId('canvas-summary').textContent = 'Anatomy unavailable.';
}
byId('retry').onclick = () => location.reload();
canvas.addEventListener('webglcontextlost', () => unavailable('The graphics context was lost. Reload the desk to recover.'));
try {
  checkScene(scene);
  if (!activeFold()) throw new Error(`Missing initial fold: ${state.fold}`);
  for (const fold of scene.folds) byId('fold').add(new Option(fold.name, fold.id));
  byId('fold').value = state.fold;
  byId('input-note').textContent = `Reference length ${scene.length} mm, nominal outer radius ${scene.radius} mm, fold spacing ${scene.foldPitch} mm. ${scene.provenance.geometry} ${scene.provenance.contents}`;
  byId('motion-note').textContent = `${scene.provenance.motion} ${scene.provenance.landmarks}`;
  viewport = createViewport(canvas, byId('annotations'), byId('camera-preview'));
  viewport.resize();
  updateTrace();
  redraw();
  new ResizeObserver(() => {
    if (!viewport) return;
    viewport.resize();
    renderFrame();
  }).observe(byId('scene'));
} catch (error) {
  console.error(error);
  unavailable(`Anatomy unavailable: ${error.message}`);
}

createMethod(pause);
const requestedView = new URLSearchParams(location.search).get('view');
if (requestedView === 'microscopy') byId('microscopy').click();
else if (viewport && requestedView === 'fly-through') journey.enter(false, true);
else if (viewport && requestedView === 'camera') {
  byId('motion').value = state.motion = 'wave';
  updateTrace();
  changeView('long');
  journey.enter(false);
}
else if (viewport && requestedView === 'mechanics') byId('mechanics').click();
else if (viewport && requestedView && requestedView !== 'method') showWarning('Unknown opening view. Choose a view on the desk.');
