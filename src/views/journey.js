import { route, stops } from '../model/journey.js';

const byId = id => document.getElementById(id);

export function createJourney(state, { pause, togglePlayback, schedule, redraw, drawScene, valid }) {
  const camera = state.inspection;
  const button = byId('fly-through');
  const launcher = button.parentElement;
  const panel = document.querySelector('.flight-panel');
  const play = byId('fly-play');
  const range = byId('fly-position');
  const lens = byId('fly-lens');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const landmarks = [0, ...stops.map(stop => stop.distance), route.length];
  let lastMode;
  range.max = route.length;
  for (const stop of stops) {
    const tick = document.createElement('i');
    tick.style.left = `${100 * stop.distance / route.length}%`;
    byId('fly-ticks').append(tick);
  }

  function update(distance) {
    camera.distance = distance;
    const closest = stops.reduce((best, stop) =>
      Math.abs(stop.distance - distance) < Math.abs(best.distance - distance) ? stop : best);
    const where = distance < 6 ? 'Entry' : distance > 57 && camera.lens === 'guided' ? 'Looking back'
      : distance > 57 ? 'Distal end' : `Near ${closest.name}`;
    const progress = `${distance.toFixed(1)} / ${route.length} mm`;
    byId('fly-location').textContent = where;
    byId('fly-distance').textContent = progress;
    range.value = distance;
    range.setAttribute('aria-valuetext', `${where}, ${progress} on the reference axis`);
    byId('fly-back').disabled = distance === 0;
    byId('fly-forward').disabled = distance === route.length;
  }

  function playbackLabels() {
    const label = camera.playing ? 'Pause fly-through' : 'Play fly-through';
    play.setAttribute('aria-label', label);
    play.title = camera.distance === route.length ? 'Replay fly-through' : label;
    byId('fly-both').textContent = camera.playing && state.playing ? 'Pause both' : 'Play both';
  }

  function stop() {
    camera.playing = false;
    playbackLabels();
  }

  function toggle() {
    if (camera.playing) return stop();
    if (!camera.active || !valid()) return;
    if (camera.distance === route.length) update(0);
    camera.playing = true;
    playbackLabels();
    schedule();
  }

  function advance(seconds) {
    const travel = seconds * route.length / route.duration * Number(byId('fly-speed').value);
    update(Math.min(route.length, camera.distance + travel));
    if (camera.distance === route.length) stop();
  }

  function seek(distance) {
    update(distance);
    stop();
    drawScene();
  }

  function lookThrough() {
    if (state.view === 'lumen') return;
    camera.overview = state.view;
    state.view = 'lumen';
    redraw();
  }

  function returnToOverview() {
    state.view = camera.overview === 'lumen' ? 'outside' : camera.overview;
    redraw();
  }

  function exit() {
    stop();
    camera.active = false;
    if (state.view === 'lumen') state.view = camera.overview;
    redraw();
  }

  function enter(autoplay, expanded = false) {
    camera.active = true;
    camera.overview = state.view;
    if (expanded) state.view = 'lumen';
    update(camera.distance);
    redraw();
    if (autoplay && !reduced.matches) toggle();
  }
  button.onclick = () => camera.active ? exit() : enter(true);
  play.onclick = toggle;
  byId('camera-preview').onclick = lookThrough;
  byId('fly-return').onclick = returnToOverview;
  byId('fly-both').onclick = () => {
    if (state.playing && camera.playing) return pause();
    if (!state.playing) togglePlayback();
    if (!camera.playing) toggle();
  };
  byId('fly-cone').onclick = () => {
    camera.cone = !camera.cone;
    byId('fly-cone').setAttribute('aria-pressed', String(camera.cone));
    drawScene();
  };
  byId('fly-align').onclick = () => seek(stops.find(stop => stop.id === state.fold).distance);
  byId('fly-back').onclick = () => seek(landmarks.findLast(n => n < camera.distance));
  byId('fly-forward').onclick = () => seek(landmarks.find(n => n > camera.distance));
  range.oninput = () => seek(range.valueAsNumber);
  lens.onchange = () => {
    Object.assign(camera, { lens: lens.value, zoom: 1, yaw: 0, pitch: 0 });
    update(camera.distance);
    drawScene();
  };
  reduced.addEventListener('change', () => { if (reduced.matches) pause(); });

  function sync() {
    const inside = camera.active && state.view === 'lumen';
    const available = valid();
    const mode = `${camera.active}:${inside}:${available}`;
    if (lastMode === mode) return;
    lastMode = mode;
    const focused = document.activeElement === button;
    document.body.classList.toggle('inspecting', camera.active);
    byId('flight').classList.toggle('through', inside);
    button.setAttribute('aria-pressed', String(camera.active));
    button.setAttribute('aria-label', camera.active ? 'Close inspection camera' : 'Fly-through');
    button.querySelector('span').textContent = camera.active ? 'Close camera' : 'Fly-through';
    button.title = camera.active ? 'Close inspection camera' : 'Open the live inspection camera';
    button.disabled = !camera.active && !available;
    byId('flight').hidden = !camera.active || !available;
    // Keep the same toggle reachable when a failed sample replaces the camera panel.
    const host = camera.active ? (available ? panel : byId('run-notice')) : launcher;
    if (button.parentElement !== host) {
      host.append(button);
      launcher.hidden = camera.active;
      if (focused) button.focus({ preventScroll: true });
    }
    byId('camera-preview').hidden = byId('fly-cone').hidden = inside;
    byId('fly-return').hidden = !inside;
  }
  return { stop, toggle, sync, enter, exit, advance, seek, lookThrough, returnToOverview, playbackLabels };
}
