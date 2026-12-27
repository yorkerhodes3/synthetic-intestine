// Coordinates locate the atlas's printed numbers, not corresponding points on the model.
const fields = [
  {
    name: 'Villi and the wall', kind: 'Light microscopy', barNm: 200000, barPx: 317,
    description: 'A blue-stained section shows villi projecting into the lumen. They are smaller than the broad folds in the 3D view.',
    keys: [
      ['Lumen', .83, .06, 'The space above the absorptive surface.'],
      ['Surface cells', .764, .324, 'Absorptive cells cover the outside of each villus.'],
      ['Gland', .388, .89, 'Intestinal glands, also called crypts, extend down between villi.'],
      ['Lamina propria', .489, .86, 'Connective tissue in the lining supports the epithelium.'],
      ['Thin muscle', .24, .77, 'The muscularis mucosae is part of the mucosa. Compare it with the deeper muscle coat at 7.'],
      ['Submucosa', .124, .77, 'The arrow points to connective tissue beneath the thin muscle.'],
      ['Muscle coat', .079, .86, 'Only part of the main muscle coat is in this field. An unseen layer is not absent.'],
    ],
  },
  {
    name: 'Inside a villus', kind: 'Electron microscopy', barNm: 20000, barPx: 513,
    description: 'Follow the lining at the left edge into the supporting tissue and capillary on the right.',
    keys: [
      ['Lumen', .052, .672, 'This open space borders the absorptive surface.'],
      ['Brush border', .096, .47, 'The fine fringe is made of microvilli on individual cells.'],
      ['Nucleus', .403, .53, 'A dark oval near the base of an absorptive cell.'],
      ['Mucous cell', .43, .65, 'A mucus-producing cell lies among the absorptive cells.'],
      ['Mucus droplets', .31, .788, 'The droplets collect near the surface of the mucous cell.'],
      ['Vessel lining', .953, .557, 'The nucleus belongs to a cell lining the capillary.'],
      ['Capillary', .864, .467, 'This is a vessel lumen, not the intestinal lumen at 1.'],
      ['Villus core', .654, .425, 'The connective tissue inside the villus supports small vessels.'],
    ],
  },
  {
    name: 'Connective tissue', kind: 'Electron microscopy', barNm: 5000, barPx: 313,
    description: 'The villus contains cells and collagen fibrils. Their appearance does not establish the strength of a layer.',
    keys: [
      ['Lamina propria', .068, .785, 'The connective tissue lies beneath the surface epithelium.'],
      ['Fibroblast', .38, .62, 'The number lies over the nucleus of a connective tissue cell.'],
      ['Lysosomes', .087, .534, 'These small structures are within the fibroblast.'],
      ['Collagen fibrils', .228, .221, 'The fine strands are structural evidence, not a measurement of load or failure.'],
      ['Eosinophil', .67, .31, 'Notice the dense granules in this immune cell.'],
      ['Blood vessel', .826, .9, 'A portion of a vessel runs along the lower right edge.'],
    ],
  },
  {
    name: 'The brush border', kind: 'Electron microscopy', barNm: 500, barPx: 456,
    description: 'Look at the edge of one absorptive cell. Microvilli are projections of this cell, not another row of whole villi.',
    keys: [
      ['Microvilli', .854, .695, 'Closely packed projections increase the exposed surface of a single cell.'],
      ['Filament cores', .701, .764, 'The two arrows mark supporting protein filaments within the projections.'],
      ['Terminal web', .52, .53, 'The filament roots meet a network beneath the cell surface.', [.725, .215]],
      ['Ribosomes', .227, .398, 'The small dark clusters sit in the cytoplasm.', [.381, .141]],
    ],
  },
];

const distanceLabel = nm => nm >= 1000 ? `${nm / 1000} µm` : `${nm} nm`;

export function createMicroscopy() {
  const get = id => document.getElementById(`micro-${id}`);
  const buttons = [...document.querySelectorAll('.micro-fields button')];
  const stage = get('stage'), image = get('image'), mark = get('mark'), key = get('key');
  const pointers = new Map();
  const clamp = (n, limit) => Math.min(limit, Math.max(-limit, n));
  const prompt = 'Tap a printed number or its key to inspect it. Drag to pan when enlarged.';
  let zoom = 1, dx = 0, dy = 0, target, field, tap;

  function draw() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h || !image.naturalWidth || image.hidden) return;
    const scale = zoom * Math.min(w / image.naturalWidth, h / image.naturalHeight);
    const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
    if (target) {
      dx = (0.5 - target[0]) * width;
      dy = (0.5 - target[1]) * height;
    }
    dx = clamp(dx, Math.max(0, (width - w) / 2));
    dy = clamp(dy, Math.max(0, (height - h) / 2));
    const x = (w - width) / 2 + dx, y = (h - height) / 2 + dy;
    image.style.width = `${width}px`;
    image.style.transform = `translate(${x}px, ${y}px)`;
    const pxPerNm = scale * field.barPx / field.barNm;
    const limit = Math.min(w / 4, 115);
    const unit = 10 ** Math.floor(Math.log10(limit / pxPerNm));
    const nm = [5, 2, 1].find(n => n * unit * pxPerNm <= limit) * unit;
    get('line').style.width = `${nm * pxPerNm}px`;
    get('bar').textContent = `≈ ${distanceLabel(nm)}`;
    mark.hidden = !target;
    if (target) {
      mark.style.left = `${x + target[0] * width}px`;
      mark.style.top = `${y + target[1] * height}px`;
      mark.style.width = mark.style.height = `${Math.max(34, width * 0.046)}px`;
    }
    get('zoom').textContent = `${zoom.toFixed(1)}× view`;
    get('in').disabled = zoom >= 4;
    get('out').disabled = zoom <= 1;
  }

  function focus(item, point) {
    target = item && (point ?? [item[1], item[2]]);
    zoom = item ? 2.5 : 1;
    dx = dy = 0;
    for (const [index, button] of [...key.children].entries()) {
      button.setAttribute('aria-pressed', String(field.keys[index] === item));
    }
    get('detail').textContent = item ? item[3] : prompt;
    draw();
    if (item && matchMedia('(max-width: 790px)').matches) stage.scrollIntoView({ block: 'nearest' });
  }

  function select(index) {
    field = fields[index];
    pointers.clear();
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    get('kind').textContent = `Fig. ${index + 6} · ${field.kind}`;
    get('name').textContent = field.name;
    get('bar').textContent = get('detail').textContent = '';
    get('line').style.width = '0';
    get('description').textContent = field.description;
    image.hidden = mark.hidden = true;
    get('status').textContent = 'Loading local micrograph…';
    get('zoom').textContent = '';
    get('in').disabled = get('out').disabled = get('fit').disabled = true;
    image.alt = `Rodent jejunum. ${field.description} Scale bar: ${distanceLabel(field.barNm)}.`;
    key.replaceChildren();
    field.keys.forEach((item, i) => {
      const button = document.createElement('button');
      button.innerHTML = `<span>${i + 1}</span>${item[0]}`;
      button.onclick = () => focus(item);
      button.disabled = true;
      key.append(button);
    });
    image.src = buttons[index].querySelector('img').src;
  }

  buttons.forEach((button, i) => { button.onclick = () => select(i); });
  image.onload = () => {
    get('status').textContent = '';
    image.hidden = get('fit').disabled = false;
    for (const button of key.children) button.disabled = false;
    focus(null);
  };
  image.onerror = () => {
    get('status').textContent = 'Image unavailable. Choose another field or open the NTP atlas below.';
    get('detail').textContent = '';
  };
  get('fit').onclick = () => focus(null);

  function move(factor, x = 0, y = 0, panX = 0, panY = 0) {
    if (image.hidden) return;
    const next = Math.max(1, Math.min(4, zoom * factor));
    dx = x + (dx - x) * next / zoom + panX;
    dy = y + (dy - y) * next / zoom + panY;
    zoom = next;
    target = null;
    for (const button of key.children) button.setAttribute('aria-pressed', 'false');
    get('detail').textContent = prompt;
    draw();
  }
  get('out').onclick = () => move(1 / 1.4);
  get('in').onclick = () => move(1.4);
  stage.onkeydown = event => {
    const action = {
      ArrowLeft: () => move(1, 0, 0, 36), ArrowRight: () => move(1, 0, 0, -36),
      ArrowUp: () => move(1, 0, 0, 0, 36), ArrowDown: () => move(1, 0, 0, 0, -36),
      Home: () => focus(null), '+': () => move(1.4), '=': () => move(1.4), '-': () => move(1 / 1.4),
    }[event.key];
    if (action) { event.preventDefault(); action(); }
  };
  function position(event) {
    const rect = stage.getBoundingClientRect();
    return [event.clientX - rect.left - rect.width / 2, event.clientY - rect.top - rect.height / 2];
  }
  stage.addEventListener('wheel', e => {
    e.preventDefault();
    move(Math.exp(-e.deltaY * 0.001), ...position(e));
  }, { passive: false });
  stage.onpointerdown = e => {
    if (e.button || image.hidden || pointers.size >= 2) return;
    stage.setPointerCapture(e.pointerId);
    tap = pointers.size ? null : position(e);
    pointers.set(e.pointerId, position(e));
  };
  stage.onpointermove = e => {
    const prior = pointers.get(e.pointerId);
    if (!prior) return;
    const next = position(e);
    if (tap && Math.hypot(tap[0] - next[0], tap[1] - next[1]) < 4) return;
    tap = null;
    pointers.set(e.pointerId, next);
    const other = [...pointers.values()].find(point => point !== next);
    if (!other) return move(1, 0, 0, next[0] - prior[0], next[1] - prior[1]);
    const distance = p => Math.hypot(other[0] - p[0], other[1] - p[1]);
    if (distance(prior) > 0) move(distance(next) / distance(prior),
      (prior[0] + other[0]) / 2, (prior[1] + other[1]) / 2,
      (next[0] - prior[0]) / 2, (next[1] - prior[1]) / 2);
  };
  stage.onpointerup = e => {
    if (pointers.delete(e.pointerId) && tap) {
      const r = image.getBoundingClientRect();
      let closest = Math.max(16, r.width * 0.021), hit;
      for (const item of field.keys) {
        const [, x, y, , ...other] = item;
        for (const point of [[x, y], ...other]) {
          const distance = Math.hypot(e.clientX - r.left - point[0] * r.width, e.clientY - r.top - point[1] * r.height);
          if (distance < closest) {
            closest = distance;
            hit = { item, point };
          }
        }
      }
      if (hit) focus(hit.item, hit.point);
    }
    tap = null;
  };
  stage.onpointercancel = stage.onlostpointercapture = e => {
    pointers.delete(e.pointerId);
    tap = null;
  };
  new ResizeObserver(draw).observe(stage);
  return fold => {
    get('context').textContent = `Four separate micrographs. None is registered to ${fold} or to another field.`;
    select(0);
  };
}
