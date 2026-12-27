// Rebuild the gallery and share cards from the production desk and the portfolio's Wayfinder assets.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { preview } from 'vite';

if (!process.argv[2]) throw new Error('Pass the path to the yorkerhodes3/portfolio checkout.');
const portfolio = resolve(process.argv[2]);
const helper = name => import(pathToFileURL(join(portfolio, 'src', 'lib', name)));
const { adoptPicture } = await helper('picture.mjs');
const { inlineFontFaces } = await helper('fonts.mjs');
const sharp = createRequire(join(portfolio, 'package.json'))('sharp');
const tokens = await readFile(join(portfolio, 'src', 'site', 'css', 'tokens.css'), 'utf8');
const mark = await readFile(join('src', 'views', 'mark.svg'));
const files = new Map();

async function gallery(browser, url) {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce',
  });
  const control = id => page.locator(`#${id}`);
  const capture = async id => {
    await page.mouse.click(4, 4);
    await expect(control('instant')).toHaveText('3.00 s');
    const picture = await adoptPicture(await page.screenshot({ scale: 'css', animations: 'disabled' }));
    if (picture.length > 250 * 1024) throw new Error(`${id} exceeds the portfolio size target.`);
    files.set(join('.portfolio', `${id}.webp`), picture);
  };
  await page.goto(`${url}?view=camera`);
  await expect(control('canvas-summary')).toContainText('Lengthwise, Fold 03');
  await page.evaluate(() => document.fonts.ready);
  await page.context().setOffline(true);
  await control('motion').selectOption('combined');
  await control('time').fill('60');
  await control('fly-lens').selectOption('wall');
  await control('fly-align').click();
  await control('fly-cone').click();
  await expect(control('fly-position')).toHaveValue('32');
  await expect(control('narrowing')).toHaveText('20.0%');
  await expect(control('shortening')).toHaveText('5.0%');
  await capture('fold-camera');

  await control('fly-through').click();
  await control('peel').click();
  await control('level').fill('4');
  await expect(control('level-label')).toContainText('Mucosa exposed');
  await capture('wall-layers');

  // Read the actual transparent model during the redraw, before WebGL discards its buffer.
  const model = await control('anatomy').evaluate(canvas => {
    document.getElementById('home').click();
    return canvas.toDataURL().split(',')[1];
  });
  const { data, info } = await sharp(Buffer.from(model, 'base64')).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
  if (info.width < 600 || info.height < 450 || !info.trimOffsetLeft || !info.trimOffsetTop) {
    throw new Error('Check the peel render for a blank or clipped figure.');
  }

  await control('reassemble').click();
  await control('mechanics').click();
  await control('metric').selectOption('Radius');
  await page.locator('[data-view=cross]').click();
  await expect(control('canvas-summary')).toContainText('baseline 11.11 mm, stiffer 10.53 mm');
  await capture('ring-comparison');
  await page.close();
  return data;
}

async function shareCard(browser, figure, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>
    ${inlineFontFaces()}
    ${tokens}
    body { margin:0; height:100vh; overflow:hidden; color:var(--fg); background:var(--bg) radial-gradient(ellipse 52% 88% at 76% 42%,#45266a 0%,#261638 47%,var(--bg) 90%); }
    body::before { content:""; position:absolute; inset:0; background:radial-gradient(#bdb1d63d 1px,transparent 1.4px) 0 0 / 24px 24px; mask-image:linear-gradient(90deg,transparent 30%,black 80%); }
    main { position:absolute; left:5.3%; top:10%; }
    header, footer { display:flex; align-items:center; gap:16px; font:700 18px var(--font-mono); letter-spacing:.1em; text-transform:uppercase; color:var(--accent); }
    h1 { margin:42px 0 24px; font:400 10.3vw/.9 var(--font-display); letter-spacing:.012em; }
    h1::after { content:"."; color:var(--accent); }
    p { margin:0; font:400 30px/1.3 var(--font-text); color:var(--fg); }
    figure { position:absolute; margin:0; right:3.5%; top:6%; height:76%; width:55%; display:grid; place-items:center; }
    figure::before, figure::after { content:""; position:absolute; height:94%; aspect-ratio:1; border:1px solid #a788eb65; border-radius:50%; }
    figure::after { height:112%; border-color:#a788eb38; }
    figure img { position:absolute; width:100%; height:100%; object-fit:contain; z-index:1; filter:drop-shadow(0 20px 22px #10081eb0); }
    footer { position:absolute; bottom:6%; left:5.3%; right:5.3%; justify-content:space-between; font-size:16px; font-weight:400; color:var(--muted); border-top:1px solid #bdb1d652; padding-top:20px; }
    b { color:var(--accent); }
  </style>
  <main>
    <header><img src="data:image/svg+xml;base64,${mark.toString('base64')}" width="44">Anatomy workbench</header>
    <h1>Synthetic<br>Intestine</h1>
    <p>Can you tell narrowing<br>from shortening?</p>
  </main>
  <figure><img src="data:image/png;base64,${figure.toString('base64')}"></figure>
  <footer><span>Yorke E. Rhodes III</span><span>Proximal jejunum &nbsp; <b>/</b> &nbsp; 3D teaching model</span></footer>`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...Array.from(document.images, image => image.decode())]));
  const png = await sharp(await page.screenshot()).png({ compressionLevel: 9 }).toBuffer();
  await page.close();
  if (png.length >= 1_000_000) throw new Error(`Share card at ${width}px is too large.`);
  return png;
}

const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'msedge' : 'chromium' });
try {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
  try {
    const figure = await gallery(browser, server.resolvedUrls.local[0]);
    files.set(join('public', 'og-image.png'), await shareCard(browser, figure, 1200, 630));
    files.set(join('.github', 'social-preview.png'), await shareCard(browser, figure, 1280, 640));
  } finally {
    await server.close();
  }
} finally {
  await browser.close();
}
for (const [name, size] of [['favicon-32', 32], ['apple-touch-icon', 180]]) {
  files.set(join('public', `${name}.png`), await sharp(mark, { density: 360 }).resize(size).png().toBuffer());
}
for (const [path, bytes] of files) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, bytes);
  console.log(`${path}: ${bytes.length} bytes`);
}
