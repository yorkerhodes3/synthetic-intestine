import { route, stops } from '../model/journey.js';

const byId = id => document.getElementById(id);

export function createJourney(state, { pause, redraw, drawScene, restoreCamera, valid }) {
  const button = byId('fly-through');
  const play = byId('fly-play');
  const range = byId('fly-position');
  const lens = byId('fly-lens');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const landmarks = [0, ...stops.map(stop => stop.distance), route.length];
  let animation, previousView;
  range.max = route.length;
  for (const stop of stops) {
    const tick = document.createElement('i');
    tick.style.left = `${100 * stop.distance / route.length}%`;
    byId('fly-ticks').append(tick);
  }

  function update(distance) {
    state.travelMm = distance;
    const closest = stops.reduce((best, stop) =>
      Math.abs(stop.distance - distance) < Math.abs(best.distance - distance) ? stop : best);
    const where = distance < 6 ? 'Entry' : distance > 57 && state.lens === 'guided' ? 'Looking back'
      : distance > 57 ? 'Distal end' : `Near ${closest.name}`;
    const progress = `${distance.toFixed(1)} / ${route.length} mm`;
    byId('fly-location').textContent = where;
    byId('fly-distance').textContent = progress;
    range.value = distance;
    range.setAttribute('aria-valuetext', `${where}, ${progress} on the reference axis`);
    byId('fly-back').disabled = distance === 0;
    byId('fly-forward').disabled = distance === route.length;
  }

  function stop() {
    cancelAnimationFrame(animation);
    animation = null;
    play.setAttribute('aria-label', 'Play fly-through');
    play.title = state.travelMm === route.length ? 'Replay fly-through' : 'Play fly-through';
  }

  function toggle() {
    if (animation != null) return stop();
    if (!valid()) return;
    pause();
    if (state.travelMm === route.length) update(0);
    play.setAttribute('aria-label', 'Pause fly-through');
    play.title = 'Pause fly-through';
    let last;
    function tick(now) {
      const advance = Math.min(100, now - (last ?? now)) / 1000 * route.length / route.duration;
      last = now;
      update(Math.min(route.length, state.travelMm + advance * Number(byId('speed').value)));
      drawScene();
      if (state.travelMm === route.length) stop();
      else animation = requestAnimationFrame(tick);
    }
    animation = requestAnimationFrame(tick);
  }

  function seek(distance) {
    update(distance);
    pause();
    drawScene();
  }

  function exit() {
    pause();
    Object.assign(state, previousView);
    redraw();
  }

  function enter(autoplay) {
    pause();
    const { view, zoom, yaw, pitch } = state;
    previousView = { view, zoom, yaw, pitch };
    state.view = 'journey';
    state.lens = lens.value = 'guided';
    restoreCamera();
    update(0);
    redraw();
    if (autoplay && !reduced.matches) toggle();
  }
  button.onclick = () => state.view === 'journey' ? exit() : enter(true);
  play.onclick = toggle;
  byId('fly-back').onclick = () => seek(landmarks.findLast(n => n < state.travelMm));
  byId('fly-forward').onclick = () => seek(landmarks.find(n => n > state.travelMm));
  range.oninput = () => seek(range.valueAsNumber);
  lens.onchange = () => {
    state.lens = lens.value;
    update(state.travelMm);
    restoreCamera();
    drawScene();
  };
  reduced.addEventListener('change', stop);

  function sync() {
    const inside = state.view === 'journey';
    button.setAttribute('aria-pressed', String(inside));
    button.setAttribute('aria-label', inside ? 'Exit fly-through' : 'Fly-through');
    button.querySelector('span').textContent = inside ? 'Exit tour' : 'Fly-through';
    button.title = inside ? 'Return to the previous view' : 'Fly through the lumen';
    button.disabled = !inside && !valid();
    byId('flight').hidden = !inside || !valid();
    if (inside) byId('lining-note').textContent = state.visible.at(-1) ? 'Illustrative villi' : 'Mucosa hidden';
    if (inside && !valid()) stop();
  }
  return { stop, toggle, sync, enter, exit };
}
