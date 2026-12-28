import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const readouts = async page => page.locator('#instant, .readings output, .readings span').allTextContents();

function keepRenderedPixels() {
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) {
    return original.call(this, type, type === 'webgl2' ? { ...options, preserveDrawingBuffer: true } : options);
  };
}

// Compare the rendered material and projected annotations, not the browser's
// compositing of toolbars, focus rings and translucent dialogs over the canvas.
async function renderedFrame(page, region = '#anatomy') {
  return page.locator('#anatomy').evaluate(async (canvas, selector) => {
    const gl = canvas.getContext('webgl2');
    const bounds = canvas.getBoundingClientRect();
    const area = document.querySelector(selector).getBoundingClientRect();
    const sx = canvas.width / bounds.width, sy = canvas.height / bounds.height;
    const width = Math.round(area.width * sx), height = Math.round(area.height * sy);
    const pixels = new Uint8Array(width * height * 4);
    gl.readPixels(Math.round((area.left - bounds.left) * sx), Math.round((bounds.bottom - area.bottom) * sy),
      width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    if (!pixels.some(value => value)) throw new Error('No rendered pixels');
    let clear = 0;
    for (let i = 3; i < pixels.length; i += 4) if (!pixels[i]) clear++;
    const digest = await crypto.subtle.digest('SHA-256', pixels);
    return {
      opening: clear / (width * height),
      pixels: Array.from(new Uint8Array(digest)),
      markers: document.querySelector('#annotations').innerHTML,
    };
  }, region);
}

test.beforeEach(async ({ page, baseURL }) => {
  page.on('pageerror', error => { throw error; });
  await page.route('**/*', route => {
    expect(new URL(route.request().url()).origin).toBe(baseURL);
    return route.continue();
  });
});

async function openDesk(page) {
  await page.goto('/');
  await expect(page.locator('#anatomy')).toBeVisible();
  await expect(page.locator('#canvas-summary')).toContainText('Fold 03');
  await page.evaluate(() => document.fonts.ready);
  await page.context().setOffline(true);
}

test('the static release works offline, with labeled assumptions and a common clock', async ({ page }) => {
  await openDesk(page);
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Open region map' }).click();
  await expect(page.locator('#map strong')).toHaveText(['Duodenum', 'Jejunum', 'Ileum']);
  await page.keyboard.press('Escape');
  const tools = page.getByRole('navigation', { name: 'Workbench tools' });
  await expect(tools).not.toContainText(/Evidence|Guide/);
  const method = tools.getByRole('link', { name: 'Method' });
  await method.press('Enter');
  await expect(page.getByRole('main', { name: 'Method' })).toBeVisible();
  await expect(page.locator('#evidence')).toContainText('Published observation');
  await expect(page.locator('#evidence')).toContainText('Synthetic dimensions');
  await expect(page.locator('#calculation-note')).toBeHidden();
  await page.getByRole('link', { name: 'Guide' }).click();
  await expect(page.getByRole('heading', { name: 'Follow one fold' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(method).toBeFocused();
  await page.locator('#time').fill('60');
  const before = await readouts(page);
  expect(before).toContain('20.0%');
  expect(before).toContain('5.0%');
  const images = [];
  const title = page.locator('#region-title');
  const titleBox = await title.boundingBox();
  for (const name of ['Exterior', 'Lumen', 'Lengthwise', 'Cross-section']) {
    await page.getByRole('button', { name, exact: true }).click();
    expect(await title.boundingBox()).toEqual(titleBox);
    await expect(page.locator('#canvas-summary')).toContainText(`${name}, Fold 03 at 3.00 s`);
    expect(await readouts(page)).toEqual(before);
    const shot = await page.locator('#anatomy').screenshot();
    expect(images.some(previous => previous.equals(shot))).toBe(false);
    images.push(shot);
  }
  await page.locator('#motion').selectOption('camera');
  const fixed = await readouts(page);
  const rotated = await page.locator('#annotations .locator').first().getAttribute('cx');
  await page.locator('#time').press('Home');
  expect((await readouts(page)).slice(1)).toEqual(fixed.slice(1));
  await expect(page.locator('#annotations .locator').first()).not.toHaveAttribute('cx', rotated);
  await page.locator('[data-view=outside]').click();
  await page.locator('[data-fold=F02]').click();
  await expect(page.locator('#fold')).toHaveValue('F02');
  await page.locator('#loop').click();
  await page.locator('#time').fill('119');
  await page.locator('#play').click();
  await expect(page.locator('#instant')).toHaveText('6.00 s');
  await expect(page.locator('#play')).toHaveAttribute('aria-label', 'Play');
});

test('Method pauses both clocks and preserves the calculated inspection across chapters and Back', async ({ page }) => {
  await page.goto('/?view=camera');
  await page.context().setOffline(true);
  await page.locator('#mechanics').click();
  await page.locator('#comparison-run').click();
  await page.locator('#fold').selectOption('F04');
  await page.locator('#fly-both').click();
  await expect(page.locator('#fly-position')).not.toHaveValue('0');
  await page.getByRole('link', { name: 'Method' }).click();
  const time = await page.locator('#time').inputValue();
  const distance = await page.locator('#fly-position').inputValue();
  await expect(page.locator('#calculation-note')).toBeVisible();
  await expect(page.locator('#evidence-mode')).toContainText('Stiffer');
  await expect(page.locator('#input-note')).toBeHidden();
  await page.getByRole('link', { name: 'Muscle and tension' }).click();
  await expect(page.locator('#sources-mechanics summary')).toBeFocused();
  await expect(page.locator('#sources-mechanics')).toContainText('Human tensile tests');
  await page.getByRole('link', { name: 'AI Usage' }).click();
  await expect(page.locator('#usage-glance')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('/?view=camera');
  await expect(page.locator('#camera-preview')).toBeVisible();
  await expect(page.locator('#fold')).toHaveValue('F04');
  await expect(page.locator('#comparison-run')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#play')).toHaveAttribute('aria-label', 'Play');
  await expect(page.locator('#fly-play')).toHaveAttribute('aria-label', 'Play fly-through');
  await expect(page.locator('#time')).toHaveValue(time);
  await expect(page.locator('#fly-position')).toHaveValue(distance);
});

test('Evidence searches original sources offline and retains the exact locators and evidence limits', async ({ page }) => {
  await openDesk(page);
  await page.getByRole('link', { name: 'Method' }).click();
  await page.getByRole('link', { name: 'Browse all sources' }).click();
  await expect(page).toHaveURL('/?view=method#sources');
  const search = page.getByRole('searchbox', { name: 'Search sources' });
  const results = page.locator('#source-topics li:visible');
  await search.fill('moller');
  await expect(results).toHaveCount(1);
  await expect(results).toContainText('Möller');
  await expect(results.getByRole('link', { name: /Table 5/ })).toHaveAttribute('href', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#T5');
  await search.fill('10.1016/S0021-9290(02)00084-2');
  await expect(results).toContainText('Excised specimens');
  await search.fill('MHS 248');
  await expect(results.locator('a[href$="z=3.600"]')).toBeVisible();
  await expect(results.locator('a[href$="z=5.000"]')).toBeVisible();
  await search.fill('no matching publication xyz');
  await expect(page.locator('#source-count')).toContainText('No matching sources');
  await search.press('Escape');
  await expect(search).toHaveValue('');
  await page.getByRole('button', { name: 'Expand all' }).click();
  await expect(page.locator('#sources-survey li:visible')).toHaveCount(9);
  await expect(page.locator('#sources-dicom a').filter({ hasText: 'Image Plane' })).toBeVisible();
  await expect(page.locator('#sources-checks a[href$=".pdf"]:visible')).toHaveCount(4);
  await page.getByRole('button', { name: 'Collapse all' }).click();
  await expect(results).toHaveCount(0);
  await page.getByRole('link', { name: 'Back to evidence' }).click();
  await expect(page.locator('#human-observations')).toBeInViewport();
  await page.goBack();
  await expect(page.locator('#anatomy')).toBeVisible();
});

test('fly-through scrubs a separate clock, then restores the original camera, cutout and fold', async ({ page }) => {
  await openDesk(page);
  await page.locator('#mechanics').click();
  await page.locator('#comparison-run').click();
  await page.locator('#layers-tab').click();
  await page.locator('#ring').click();
  await page.locator('#explode').click();
  await page.locator('#anatomy').press('ArrowRight');
  const markers = await page.locator('#annotations').innerHTML();
  const sample = await readouts(page);
  const launch = page.getByRole('button', { name: 'Fly-through', exact: true });
  const close = page.locator('.flight-panel').getByRole('button', { name: 'Close inspection camera' });
  await launch.press('Enter');
  await expect(close).toBeFocused();
  await expect(page.locator('.explore')).toBeHidden();
  await expect(page.locator('#fly-play')).toHaveAttribute('aria-label', 'Play fly-through');
  await expect(page.locator('#fly-position')).toHaveValue('0');
  const entrance = await page.locator('#anatomy').screenshot();
  await page.locator('#fly-forward').click();
  await expect(page.locator('#fly-location')).toContainText('Fold 01');
  await page.locator('#fly-lens').selectOption('wall');
  expect((await page.locator('#anatomy').screenshot()).equals(entrance)).toBe(false);
  await page.locator('#fly-position').fill('43.5');
  await page.getByRole('button', { name: 'View observation' }).click();
  const note = await page.locator('#record-text').inputValue();
  expect(note).toContain('Camera path: wall · 43.5 mm');
  expect(note).toContain('Showing stiffer');
  await page.keyboard.press('Escape');
  await page.locator('#fly-back').click();
  await expect(page.locator('#fly-position')).toHaveValue('42');
  await close.press('Space');
  await expect(launch).toBeFocused();
  await expect(page.locator('#fold')).toHaveValue('F03');
  expect(await readouts(page)).toEqual(sample);
  expect(await page.locator('#annotations').innerHTML()).toBe(markers);
});

test('the camera panel docks beside the tools and its X closes only the camera', async ({ page }) => {
  await openDesk(page);
  await page.locator('#fly-through').click();
  await page.locator('#fly-position').fill('60');
  await page.locator('#camera-preview').click();
  const panel = page.locator('.flight-panel');
  const close = panel.getByRole('button', { name: 'Close inspection camera' });
  for (const fullScreen of [false, true]) {
    if (fullScreen) await page.locator('#fullscreen').click();
    await expect(close.locator('.lucide-x')).toBeVisible();
    expect(await close.innerText()).toBe('');
    const dock = await panel.boundingBox();
    const tools = await page.locator('.camera').boundingBox();
    expect(dock.x + dock.width).toBeLessThan(tools.x);
    expect(dock.y + dock.height).toBeCloseTo(tools.y + tools.height, 0);
  }
  await page.locator('#play').click();
  await close.click();
  await expect(page.getByRole('button', { name: 'Exit full screen' })).toBeVisible();
  await expect(page.locator('[data-view=outside]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#play')).toHaveAttribute('aria-label', 'Pause');
  await page.getByRole('button', { name: 'Fly-through', exact: true }).click();
  await expect(page.locator('#fly-position')).toHaveValue('60');
});

test('the camera pauses for a dialog but runs independently of the tissue clock', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await openDesk(page);
  await page.locator('#fly-through').click();
  const distance = page.locator('#fly-position');
  await expect.poll(async () => Number(await distance.inputValue())).toBeGreaterThan(0);
  await page.locator('#microscopy').click();
  await expect(page.locator('#fly-play')).toHaveAttribute('aria-label', 'Play fly-through');
  await page.getByRole('button', { name: 'Close microscopy' }).click();
  await distance.fill('59.9');
  await page.locator('#fly-play').click();
  await expect(distance).toHaveValue('60');
  await expect(page.locator('#fly-location')).toHaveText('Looking back');
  await expect(page.locator('#instant')).toHaveText('1.50 s');
  await page.locator('#fly-play').click();
  await page.locator('#play').click();
  await expect(page.locator('#fly-play')).toHaveAttribute('aria-label', 'Pause fly-through');
  await expect(page.locator('#instant')).not.toHaveText('1.50 s');
  await page.locator('#time').fill('45');
  const before = Number(await distance.inputValue());
  await expect.poll(async () => Number(await distance.inputValue())).toBeGreaterThan(before);
  await expect(page.locator('#instant')).toHaveText('2.25 s');
  await page.locator('#play').click();
  await distance.fill('30');
  const frame = await page.locator('#instant').innerText();
  await expect(page.locator('#instant')).not.toHaveText(frame);
  await expect(distance).toHaveValue('30');
});

test('a draggable camera, view cone and live feed share the undulating sample across projections', async ({ page }) => {
  await page.goto('/?view=camera');
  await page.context().setOffline(true);
  const marker = page.locator('[data-camera]');
  const feed = page.getByRole('button', { name: 'Look through camera' });
  const distance = page.locator('#fly-position');
  await expect(page.locator('#motion')).toHaveValue('wave');
  await page.locator('#fly-align').click();
  await expect(distance).toHaveValue('32');
  const box = await marker.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 90, box.y, { steps: 4 });
  await page.mouse.up();
  expect(Number(await distance.inputValue())).toBeGreaterThan(32);
  await expect(page.locator('#fold')).toHaveValue('F03');
  await page.locator('#fly-cone').click();
  await expect(page.locator('.camera-cone')).toBeVisible();
  await page.locator('[data-view=cross]').click();
  await expect(page.locator('.camera-marker.projected')).toBeVisible();
  await expect(page.locator('#lining-note')).toContainText('distal to slice');
  await page.locator('#fly-align').click();
  await expect(page.locator('#lining-note')).toHaveText('Camera at slice');
  await page.locator('#time').fill('0');
  const initial = await feed.screenshot();
  await page.locator('#time').fill('60');
  expect((await feed.screenshot()).equals(initial)).toBe(false);
  await page.locator('#fly-both').click();
  await expect(page.locator('#fly-both')).toHaveText('Pause both');
  await feed.click();
  await expect(page.locator('#fly-return')).toBeVisible();
  await expect.poll(async () => Number(await distance.inputValue())).toBeGreaterThan(32);
  await expect(page.locator('#time')).not.toHaveValue('60');
  await page.locator('#fly-return').click();
  await expect(page.locator('[data-view=cross]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#play')).toHaveAttribute('aria-label', 'Pause');
  await page.locator('#mechanics').click();
  await page.locator('#circular').click();
  await expect(page.locator('#response-table')).toBeVisible();
  await expect(page.locator('#fly-both')).toHaveText('Pause both');
  await page.locator('#fly-both').click();
  await expect(page.locator('#play')).toHaveAttribute('aria-label', 'Play');
  await expect(page.locator('#fly-play')).toHaveAttribute('aria-label', 'Play fly-through');
  await page.locator('#layers-tab').click();
  await page.getByRole('button', { name: 'Hide Mucosa' }).click();
  await page.locator('[data-view=long]').click();
  await expect(page.locator('#lining-note')).toContainText('Mucosa hidden');
  await page.locator('#results-tab').click();
  await page.locator('#fly-both').click();
  await page.locator('#load').selectOption('missing');
  await expect(page.locator('#run-notice')).toContainText('Unknown interval');
  await expect(feed).toBeHidden();
  await expect(page.locator('#run-notice').getByRole('button', { name: 'Close inspection camera' })).toBeVisible();
  await page.locator('#run-reset').click();
  await expect(feed).toBeVisible();
  await expect(page.locator('.flight-panel').getByRole('button', { name: 'Close inspection camera' })).toBeVisible();
  await expect(page.locator('#fly-play')).toHaveAttribute('aria-label', 'Play fly-through');
  await expect(page.locator('#play')).toHaveAttribute('aria-label', 'Play');
});

test('the lens sees the displayed openings without changing the measured wall', async ({ page }) => {
  await page.addInitScript(keepRenderedPixels);
  await page.goto('/?view=camera');
  const inset = () => renderedFrame(page, '#camera-preview');
  await page.locator('#fly-position').fill('22');
  await page.locator('#fly-lens').selectOption('center');
  const readings = await readouts(page);
  expect((await inset()).opening).toBeCloseTo(0.5, 1);
  await page.locator('#camera-preview').click();
  expect((await renderedFrame(page)).opening).toBeCloseTo(0.5, 1);
  await page.locator('#fly-return').click();
  await page.locator('#fly-lens').selectOption('guided');
  await page.locator('#fly-position').fill('10');
  expect((await inset()).opening).toBeLessThan(0.9);
  await page.locator('#fly-position').fill('22');
  await page.locator('#fly-lens').selectOption('center');
  await page.locator('[data-view=outside]').click();
  const intact = await inset();
  expect(intact.opening).toBe(0);
  await page.locator('#peel').click();
  expect((await inset()).opening).toBe(0);
  await page.locator('[data-layer="0"]').click();
  await page.locator('#isolate').click();
  expect((await inset()).opening).toBeGreaterThan(0.05);
  await page.locator('#restore').click();
  expect((await inset()).opening).toBe(0);
  await page.locator('#window').click();
  const window = await inset();
  expect(window.opening).toBeGreaterThan(0.1);
  await page.locator('#ring').click();
  const ring = await inset();
  expect(ring.opening).toBeGreaterThan(0.1);
  expect(ring.pixels).not.toEqual(window.pixels);
  await page.locator('#explode').click();
  await page.locator('#dx').fill('5');
  expect((await inset()).pixels).toEqual(ring.pixels);
  await page.locator('#camera-preview').click();
  expect((await renderedFrame(page)).opening).toBeGreaterThan(0.1);
  await page.locator('#fly-return').click();
  await page.locator('#reassemble').click();
  expect((await inset()).pixels).toEqual(intact.pixels);
  expect(await readouts(page)).toEqual(readings);
});

test('dragging across names does not select text or disable layer picking', async ({ page }) => {
  await openDesk(page);
  await page.locator('#explode').click();
  for (const selector of ['#annotations [data-pick] text', '#layer-name']) {
    const labels = page.locator(selector);
    const first = await labels.first().boundingBox(), last = await labels.last().boundingBox();
    await page.mouse.move(first.x + 2, first.y + first.height / 2);
    await page.mouse.down();
    await page.mouse.move(last.x + last.width - 2, last.y + last.height / 2, { steps: 6 });
    expect(await page.evaluate(() => getSelection().toString())).toBe('');
    await page.mouse.up();
  }
  await page.locator('#annotations [data-pick="2"]').click();
  await expect(page.locator('#layer-name')).toHaveText('Circular muscle');
});

test('four local micrographs retain their printed scale through zoom, landmark focus and pan', async ({ page }) => {
  await openDesk(page);
  const sample = await readouts(page);
  const atlas = page.locator('.inspector').getByRole('button', { name: 'Microscopy' });
  await expect(atlas).toBeInViewport({ ratio: 1 });
  const teardown = await page.locator('.teardown').boundingBox();
  expect((await atlas.boundingBox()).y).toBeGreaterThanOrEqual(teardown.y + teardown.height);
  await expect(page.locator('.viewport #microscopy')).toHaveCount(0);
  await atlas.press('Enter');
  await expect(page.locator('#micro-context')).toContainText('None is registered to Fold 03');
  const image = page.locator('#micro-image');
  for (const [i, [nm, pixels]] of [[200000, 317], [20000, 513], [5000, 313], [500, 456]].entries()) {
    await page.locator('.micro-fields button').nth(i).click();
    await page.locator('#micro-key button').first().click();
    await expect(page.locator('#micro-mark')).toBeVisible();
    await expect(page.locator('#micro-zoom')).toHaveText('2.5× view');
    const width = (await image.boundingBox()).width;
    const label = await page.locator('#micro-bar').innerText();
    const shownNm = Number(label.split(' ')[1]) * (label.endsWith('µm') ? 1000 : 1);
    expect(Math.abs((await page.locator('#micro-line').boundingBox()).width - width * pixels / 1800 * shownNm / nm)).toBeLessThan(0.1);
    await page.locator('#micro-fit').click();
    await expect(page.locator('#micro-mark')).toBeHidden();
    expect((await image.boundingBox()).width).toBeCloseTo(width / 2.5, 1);
  }
  const stage = page.locator('#micro-stage');
  await stage.press('+');
  const before = await image.boundingBox();
  await stage.press('ArrowRight');
  expect((await image.boundingBox()).x).toBeLessThan(before.x);
  await stage.press('Home');
  await expect(page.locator('#micro-zoom')).toHaveText('1.0× view');
  await page.keyboard.press('Escape');
  await expect(atlas).toBeFocused();
  expect(await readouts(page)).toEqual(sample);
});

test('mechanics shares one sample across the comparison, model, traces and teardown', async ({ page }) => {
  await openDesk(page);
  await page.locator('#time').fill('60');
  await page.locator('#mechanics').click();
  const table = page.locator('#response-table');
  const row = text => table.getByRole('row').filter({ hasText: text }).locator('td');
  await expect(row('Hoop stretch')).toHaveText(['1.1111', '1.0526']);
  await expect(row('Pressure')).toHaveText(['100.0', '100.0']);
  await expect(page.locator('.strength')).toBeInViewport({ ratio: 1 });
  const before = await page.locator('#annotations').innerHTML();
  await page.locator('#comparison-run').click();
  expect(await page.locator('#annotations').innerHTML()).not.toBe(before);
  await expect(page.locator('#instant')).toHaveText('3.00 s');
  await page.locator('#circular').click();
  await page.locator('#longitudinal').click();
  await expect(row('Axial stretch')).toHaveText(['0.9000', '0.9000']);
  await expect(row('Axial tension')).toHaveText(['0.500', '0.500']);
  await expect(page.locator('#circular-value')).toHaveText('2.50 N/m');
  await expect(page.locator('#longitudinal-value')).toHaveText('1.50 N/m');
  await page.locator('#metric').selectOption('Pressure');
  await expect(page.locator('#baseline-value')).toHaveText('139.1 Pa');
  await expect(page.locator('#comparison-value')).toHaveText('127.6 Pa');
  await expect(page.locator('#time')).toHaveAttribute('aria-valuetext', /Showing stiffer/);
  await page.locator('#layers-tab').click();
  await page.locator('#ring').click();
  await page.locator('#explode').click();
  await expect(page.locator('#turn')).toBeInViewport({ ratio: 1 });
  await page.locator('#next-frame').click();
  const values = page.locator('#calculated-readings output');
  const lifted = await values.allTextContents();
  await page.locator('#reassemble').click();
  await page.locator('[data-view=long]').click();
  await page.locator('#results-tab').click();
  await expect(values).toHaveText(lifted);
  await expect(page.locator('#instant')).toHaveText('3.05 s');
  await page.getByRole('button', { name: 'View observation' }).click();
  const observation = await page.locator('#record-text').inputValue();
  expect(observation).toContain('Showing stiffer');
  expect(observation).toContain('One change: hoop stiffness 10 to 20 N/m');
  expect(observation).toContain('Unknown: layer strength');
  expect(observation).not.toContain('Scripted illustration');
  await page.keyboard.press('Escape');
  await page.locator('#mechanics').click();
  await expect(page.locator('#mode-label')).toHaveText('Scripted illustration');
  await expect(page.locator('#motion')).toHaveValue('combined');
  await expect(page.locator('#circumference')).toHaveText('73.3 mm');
});

test('mechanics rejects extra inputs and separates dry, missing and recoverable samples', async ({ page }) => {
  await openDesk(page);
  await page.locator('#mechanics').click();
  const notice = page.locator('#run-notice');
  await page.locator('#comparison').selectOption('single');
  await page.locator('#liquid').selectOption('dry');
  await expect(page.locator('#fill-label')).toContainText('Dry');
  await expect(page.locator('#comparison-run')).toBeHidden();
  await expect(page.locator('#other-reading')).toBeHidden();
  await page.locator('#comparison').selectOption('conflict');
  await expect(notice).toContainText('Changed inputs: hoop stiffness, applied pressure');
  await expect(page.locator('#time')).toBeDisabled();
  await expect(page.locator('#trace path')).toHaveCount(0);
  await expect(page.locator('#response-table')).toBeHidden();
  await expect(page.locator('#anatomy')).toBeHidden();
  await page.locator('#run-reset').click();
  await expect(page.locator('#comparison-value')).toHaveText('1.0000 ×');
  await page.locator('#load').selectOption('missing');
  await expect(notice).toContainText('Missing applied pressure at 3.00 s');
  await expect(page.locator('#fill-label')).toBeHidden();
  await expect(page.locator('#baseline-value')).toHaveText('—');
  await expect(page.getByRole('button', { name: 'View observation' })).toBeDisabled();
  await page.locator('#time').press('End');
  await expect(page.locator('#play')).toBeDisabled();
  await page.locator('#time').fill('59');
  await expect(page.locator('#anatomy')).toBeVisible();
  await expect(page.locator('#instant')).toHaveText('2.95 s');
  await page.locator('#next-frame').click();
  await expect(notice).toContainText('Unknown interval');
  await page.locator('#reset-mechanics').click();
  await expect(page.locator('#fill-label')).toContainText('50.0% full');
  await expect(page.locator('#time')).toHaveValue('0');
  await expect(page.locator('#play')).toBeEnabled();
});

test('full screen resizes the model and returns to the same paused inspection', async ({ page }) => {
  await openDesk(page);
  await page.locator('#time').fill('60');
  await page.locator('#ring').click();
  await page.locator('#explode').click();
  await page.locator('#anatomy').press('ArrowRight');
  const before = await readouts(page);
  const overlay = page.locator('#annotations');
  const markers = await overlay.innerHTML();
  const enter = page.getByRole('button', { name: 'Full screen', exact: true });
  const exit = page.getByRole('button', { name: 'Exit full screen' });
  await enter.click();
  await expect(exit).toBeVisible();
  expect(await page.evaluate(() => document.fullscreenElement === document.querySelector('.viewport'))).toBe(true);
  const bounds = await page.evaluate(() => `0 0 ${innerWidth} ${innerHeight}`);
  await expect(overlay).toHaveAttribute('viewBox', bounds);
  await expect(page.locator('.inspector')).toBeHidden();
  await expect(page.locator('.viewport #microscopy')).toHaveCount(0);
  await expect(page.locator('#microscopy')).toBeHidden();
  await expect(page.locator('.timeline')).toBeHidden();
  await expect(page.locator('.badge')).toBeVisible();
  await expect(page.locator('#play')).toBeVisible();
  await expect(overlay.locator('.tag')).toHaveCount(5);
  await exit.press('Enter');
  await expect(enter).toBeVisible();
  await expect.poll(() => overlay.innerHTML()).toBe(markers);
  await expect(page.locator('.inspector')).toBeVisible();
  await expect(page.locator('.inspector #microscopy')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.controls #play')).toBeVisible();
  expect(await readouts(page)).toEqual(before);

  await enter.press('Enter');
  await expect(exit).toBeVisible();
  await page.locator('[data-view=lumen]').click();
  await page.evaluate(() => document.exitFullscreen());
  await expect(enter).toBeVisible();
  await expect(page.locator('.timeline')).toBeVisible();
  await expect(page.locator('#canvas-summary')).toContainText('Lumen, Fold 03 at 3.00 s');
});

test.describe('phone', () => {
  test.use({ isMobile: true, hasTouch: true, viewport: { width: 375, height: 720 } });

  test('a microscopy source link opens its topic on a narrow phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto('/?view=method#sources-microscopy');
    await expect(page.locator('#sources-microscopy summary')).toBeInViewport();
    await expect(page.locator('#sources-microscopy a[href$="_large.jpg"]:visible')).toHaveCount(4);
    await page.getByRole('searchbox', { name: 'Search sources' }).fill('MRI');
    const tools = await page.locator('.source-tools').boundingBox();
    expect((await page.locator('#source-count').boundingBox()).y).toBeGreaterThanOrEqual(tools.y + tools.height);
    await page.getByRole('searchbox', { name: 'Search sources' }).fill('HBM692.JRZB.356');
    await expect(page.locator('#source-topics li:visible')).toContainText('Conflicting metadata');
    await page.getByRole('button', { name: 'Clear', exact: true }).tap();
    await page.getByRole('button', { name: 'Expand all' }).tap();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link', { name: 'Workbench', exact: true }).tap();
    await expect(page.locator('#anatomy')).toBeVisible();
  });

  test('AI Usage opens directly and downloads the same offline receipt shown on a narrow screen', async ({ page }) => {
    await page.goto('/?view=method#ai-usage');
    await page.context().setOffline(true);
    await expect(page.getByRole('link', { name: 'AI Usage' })).toHaveAttribute('aria-current', 'page');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('link', { name: 'Download JSON' }).tap(),
    ]);
    const data = JSON.parse(await readFile(await download.path(), 'utf8'));
    expect(data).toEqual(JSON.parse(await readFile(new URL('../review/usage-data.json', import.meta.url), 'utf8')));
    const cards = page.locator('#usage-glance > div');
    await expect(cards.filter({ hasText: 'List-price value' })).toContainText(`$${(data.totals.nano_aiu / 1e11).toFixed(2)}`);
    await expect(cards.filter({ hasText: 'First recorded day' })).toContainText(`${data.days[0].requests} requests`);
    await expect(cards.filter({ hasText: 'Last recorded day' })).toContainText(`${data.days.at(-1).requests} requests`);
    await page.getByText('Recorded prices and cache accounting').tap();
    await expect(page.locator('#usage-rates tbody tr')).toHaveCount(data.rate_groups.length);
    for (const width of [375, 811]) {
      await page.setViewportSize({ width, height: 720 });
      expect(await page.locator('.receipt-table').evaluateAll(tables => tables.every(t => t.scrollWidth === t.clientWidth))).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.getByRole('link', { name: 'Workbench', exact: true }).tap();
    await expect(page.locator('#anatomy')).toBeVisible();
  });

  test('microscopy stays in the inspector and preserves the journey after exiting full screen', async ({ page }) => {
    await page.goto('/?view=fly-through');
    await page.context().setOffline(true);
    await expect(page.locator('#fly-position')).toHaveValue('0');
    await page.locator('#fullscreen').tap();
    await expect(page.locator('#flight')).toBeInViewport({ ratio: 1 });
    const panel = await page.locator('.flight-panel').boundingBox();
    expect(panel.y + panel.height).toBeLessThan((await page.locator('.camera').boundingBox()).y);
    await page.locator('#fly-forward').tap();
    await expect(page.locator('#microscopy')).toBeHidden();
    await page.getByRole('button', { name: 'Exit full screen' }).tap();
    await page.locator('.inspector #microscopy').tap();
    const image = page.locator('#micro-image');
    await expect(image).toBeVisible();
    const field = await image.boundingBox();
    await page.touchscreen.tap(field.x + field.width * .24, field.y + field.height * .77);
    await expect(page.locator('#micro-detail')).toContainText('muscularis mucosae');
    await page.locator('#micro-fit').tap();
    const stage = await page.locator('#micro-stage').boundingBox();
    const touch = await page.context().newCDPSession(page);
    const pinch = (type, offset) => touch.send('Input.dispatchTouchEvent', {
      type, touchPoints: offset ? [-1, 1].map((sign, id) => ({
        id, x: stage.x + stage.width / 2 + sign * offset, y: stage.y + stage.height / 2,
      })) : [],
    });
    await pinch('touchStart', 30);
    await pinch('touchMove', 60);
    await pinch('touchEnd', 0);
    await expect(page.locator('#micro-zoom')).toHaveText('2.0× view');
    await page.getByRole('button', { name: 'Close microscopy' }).tap();
    await expect(page.locator('#fly-position')).toHaveValue('12');
    await expect(page.locator('#instant')).toHaveText('1.50 s');
  });

  test('mechanics preserves the selected run and keeps controls reachable after full screen and rotation', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openDesk(page);
    await page.locator('#mechanics').tap();
    await page.locator('#comparison-run').tap();
    await page.locator('#fullscreen').tap();
    const exit = page.getByRole('button', { name: 'Exit full screen' });
    await expect(exit).toBeVisible();
    await expect(page.locator('.camera')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.badge')).toContainText('Calculated · Stiffer');
    await exit.tap();
    await expect(exit).toBeHidden();
    await page.setViewportSize({ width: 651, height: 390 });
    await page.locator('#mechanics').scrollIntoViewIfNeeded();
    await expect(page.locator('#mechanics')).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('#comparison-run')).toHaveAttribute('aria-pressed', 'true');
    expect((await page.locator('.brand').boundingBox()).height).toBeLessThanOrEqual(40);
  });

  test('two fingers zoom the model without selecting a fold or rotating it', async ({ page }) => {
    await openDesk(page);
    const before = await readouts(page);
    await expect(page.locator('#gesture')).toContainText('Pinch to zoom');
    await page.locator('#fullscreen').tap();
    await expect(page.locator('#annotations')).toHaveAttribute('viewBox', '0 0 375 720');
    const touch = await page.context().newCDPSession(page);
    const send = (type, ...points) => touch.send('Input.dispatchTouchEvent', {
      type, touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    });
    const span = () => page.locator('#annotations .code').evaluateAll(([a, b]) =>
      Math.hypot(a.getAttribute('x') - b.getAttribute('x'), a.getAttribute('y') - b.getAttribute('y')));
    const initial = await span();
    const mark = await page.locator('[data-fold=F02]').boundingBox();
    const x = Math.round(mark.x + mark.width / 2), y = Math.round(mark.y + mark.height / 2);
    await send('touchStart', [x, y], [x + 60, y]);
    await send('touchMove', [x - 30, y], [x + 90, y]);
    await send('touchEnd');
    expect(await span()).toBeCloseTo(initial * 2, 2);
    expect(await page.evaluate(() => visualViewport.scale)).toBe(1);
    await expect(page.locator('#fold')).toHaveValue('F03');
    expect(await readouts(page)).toEqual(before);

    await send('touchStart', [120, 360], [240, 360]);
    await send('touchMove', [150, 360], [210, 360]);
    await send('touchCancel');
    expect(await span()).toBeCloseTo(initial, 2);
    await send('touchStart', [100, 330]);
    await send('touchMove', [145, 330]);
    await send('touchEnd');
    expect(await span()).not.toBeCloseTo(initial, 2);
  });

  test('the full-window fallback keeps the map and exit reachable after rotation', async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(document, 'fullscreenEnabled', { value: false }));
    await openDesk(page);
    await page.locator('[data-view=cross]').tap();
    const rows = await page.locator('#annotations .tag').evaluateAll(tags => tags.map(t => t.getBoundingClientRect()));
    expect(rows.every((row, i) => !i || row.top > rows[i - 1].bottom)).toBe(true);
    await page.locator('[data-view=lumen]').tap();
    await page.getByRole('button', { name: 'Full screen' }).tap();
    await expect(page.locator('#annotations')).toHaveAttribute('viewBox', '0 0 375 720');
    await expect(page.locator('#microscopy')).toBeHidden();
    await page.setViewportSize({ width: 720, height: 375 });
    await expect(page.locator('#annotations')).toHaveAttribute('viewBox', '0 0 720 375');
    await expect(page.getByRole('button', { name: 'Exit full screen' })).toBeInViewport({ ratio: 1 });
    await page.getByRole('button', { name: 'Open region map' }).tap();
    await expect(page.locator('#map')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#map')).toBeHidden();
    await expect(page.locator('.timeline')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(page.locator('.timeline')).toBeVisible();
    await expect(page.locator('[data-view=lumen]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'Full screen' })).toBeInViewport({ ratio: 1 });
  });
});

test('peel works in both directions and isolation cannot leave an empty wall', async ({ page }) => {
  await openDesk(page);
  const original = await readouts(page);
  await page.locator('#peel').press('Enter');
  for (const [i, name] of ['Longitudinal muscle', 'Circular muscle', 'Submucosa', 'Mucosa'].entries()) {
    if (i) await page.locator('#level').press('ArrowRight');
    await expect(page.locator('#level-label')).toContainText(`${name} exposed`);
    await expect(page.locator('#annotations .tag')).toHaveCount(i + 1);
  }
  await page.locator('#annotations [data-pick="0"]').click();
  await expect(page.locator('#layer-name')).toHaveText('Serosa');
  await page.locator('#isolate').click();
  await page.getByRole('button', { name: 'Hide Serosa' }).click();
  await expect(page.locator('#view-warning')).toContainText('stay visible');
  await page.locator('#restore').click();
  for (let i = 0; i < 4; i++) await page.locator('#back').press('Enter');
  await expect(page.locator('#level-label')).toHaveText('Intact wall');
  expect(await readouts(page)).toEqual(original);
});

test('the cutout outline starts off and is independent of labels, motion, cutout shape and inspection state', async ({ page }) => {
  await openDesk(page);
  const toggle = page.getByRole('button', { name: 'Cutout outline' });
  const edge = page.locator('#annotations .cutout-outline');
  const labels = page.locator('#annotations .tag');
  const reading = await readouts(page);
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(toggle).toContainText('Off');
  await page.locator('#peel').click();
  await page.locator('#level').fill('4');
  await expect(edge).toHaveCount(0);
  await expect(labels).toHaveCount(4);
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(edge).toBeVisible();
  await expect(labels).toHaveCount(4);
  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(toggle).toContainText('Off');
  await expect(page.locator('#annotations path:not(.leader)')).toHaveCount(0);
  await expect(labels).toHaveCount(4);
  await expect(page.locator('#level-label')).toContainText('Mucosa exposed');
  expect(await readouts(page)).toEqual(reading);

  await page.locator('#next-frame').click();
  for (const shape of ['window', 'ring']) {
    await page.locator(`#${shape}`).click();
    await page.locator('#explode').click();
    await expect(edge).toHaveCount(0);
    await expect(labels).toHaveCount(5);
    await toggle.click();
    await expect(edge).toBeVisible();
    await page.locator('#labels').click();
    await expect(labels).toHaveCount(0);
    await expect(edge).toBeVisible();
    await toggle.click();
    await page.locator('#labels').click();
  }
  await page.getByRole('button', { name: 'View observation' }).click();
  expect(await page.locator('#record-text').inputValue()).toContain('labels on · cutout outline off');
  await page.keyboard.press('Escape');
  await page.locator('#reassemble').click();
  await expect(page.locator('#annotations')).toContainText('Fold 03');
  await expect(page.locator('#annotations .code')).toHaveText(['A', 'B']);
  await page.locator('#peel').click();
  await expect(edge).toHaveCount(0);
});

for (const shape of ['window', 'ring']) {
  test(`lift, turn and explode a ${shape}, then reassemble on the new frame`, async ({ page }) => {
    await page.addInitScript(keepRenderedPixels);
    await openDesk(page);
    await page.locator('#fold').selectOption('F04');
    await page.locator('#next-frame').press('Enter');
    const advanced = await readouts(page);
    const reference = await renderedFrame(page);
    await page.locator('#previous-frame').press('Enter');
    const frozen = await readouts(page);
    await page.locator(`#${shape}`).press('Enter');
    await expect(page.locator('#level-label')).toHaveText('Lifted section');
    await page.locator('#explode').press('Enter');
    await expect(page.locator('#annotations .tag')).toHaveCount(5);
    await page.locator('#dx').press('ArrowUp');
    await page.locator('#dy').fill('-4');
    await page.locator('#turn').fill('37');
    await page.locator('#annotations [data-pick="2"]').click();
    await expect(page.locator('#layer-name')).toHaveText('Circular muscle');
    await expect(page.locator('#neighbors')).toContainText('Longitudinal muscle / Submucosa');
    expect(await readouts(page)).toEqual(frozen);
    await page.locator('#next-frame').press('Enter');
    expect(await readouts(page)).toEqual(advanced);
    expect((await renderedFrame(page)).pixels).not.toEqual(reference.pixels);
    await page.getByRole('button', { name: 'View observation' }).click();
    expect(await page.locator('#record-text').inputValue()).toContain(`${shape} · view offsets 1, -4 mm · turn 37°`);
    await page.keyboard.press('Escape');
    await page.locator('#reassemble').press('Enter');
    await expect(page.locator('#scene')).toHaveAttribute('aria-busy', 'false');
    await expect(page.locator('#annotations')).toContainText('Fold 04');
    expect(await readouts(page)).toEqual(advanced);
    await expect(page.locator('#fold')).toHaveValue('F04');
    await expect(page.locator('#turn')).toHaveValue('0');
    expect(await renderedFrame(page)).toEqual(reference);
  });
}

test('with motion enabled, a pointer moves the lifted section without scrubbing time', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await openDesk(page);
  const snapshot = await readouts(page);
  await page.locator('#explode').click();
  await expect(page.locator('#scene')).toHaveAttribute('aria-busy', 'false');
  const spot = await page.locator('#annotations .locator').nth(2).boundingBox();
  const x = spot.x + spot.width / 2, y = spot.y + spot.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 42, y + 18, { steps: 3 });
  await page.mouse.up();
  expect(Number(await page.locator('#dx').inputValue())).toBeGreaterThan(0);
  expect(Number(await page.locator('#dy').inputValue())).toBeLessThan(0);
  await page.locator('#reassemble').click();
  await expect(page.locator('#scene')).toHaveAttribute('aria-busy', 'false');
  await expect(page.locator('#annotations')).toContainText('Fold 03');
  expect(await readouts(page)).toEqual(snapshot);
});

test('failed graphics initialization leaves an explicit route to the region map', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, options) {
      return type === 'webgl2' ? null : original.call(this, type, options);
    };
  });
  await page.goto('/');
  await expect(page.locator('#scene-error')).toContainText('WebGL 2 is unavailable');
  await expect(page.locator('#play')).toBeDisabled();
  await page.getByRole('button', { name: 'Region map', exact: true }).click();
  await expect(page.locator('#map')).toBeVisible();
});

test('reference desktop layout and loaded frame timing meet the review target', async ({ page, browser }) => {
  await openDesk(page);
  await page.locator('#ring').click();
  await page.locator('#explode').click();
  const timing = await page.evaluate(async () => {
    const ui = ['.location', '.views', '.scene-state', '.scale', '.camera', '#annotations .tag'];
    const boxes = [...document.querySelectorAll(ui.join(','))].map(el => el.getBoundingClientRect());
    const overlaps = boxes.some((a, i) => boxes.slice(i + 1).some(b =>
      a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom));
    const controls = [...document.querySelectorAll('.desk button, .desk input, .desk select')];
    const clipped = controls.filter(el => el.offsetWidth && (el.getBoundingClientRect().bottom > innerHeight || el.getBoundingClientRect().right > innerWidth)).map(el => el.id);
    const painted = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await painted();
    const times = [];
    for (let i = 0; i < 20; i++) {
      const start = performance.now();
      document.querySelector('#next-frame').click();
      await painted();
      if (document.querySelector('#instant').textContent !== `${((31 + i) / 20).toFixed(2)} s`) throw new Error('Clock did not advance');
      times.push(Math.round(performance.now() - start));
    }
    return { overlaps, clipped, times };
  });
  console.log(browser.version(), '1280 x 800, time to second animation frame (ms):', timing.times.join(', '));
  expect(timing.overlaps).toBe(false);
  expect(timing.clipped).toEqual([]);
  expect(timing.times.filter(ms => ms <= 250).length).toBeGreaterThanOrEqual(19);
});
