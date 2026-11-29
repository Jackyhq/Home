// Renders the 1200×630 Open Graph images in public/ from site copy and the avatar.
// Run manually after changing the name, subtitle or avatar: node scripts/render-social-images.mjs
// Requires Playwright's Chromium; Chinese text uses the system CJK font (PingFang SC on macOS).
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root));
const fontData = (await read('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')).toString('base64');
const monoData = (await read('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2')).toString('base64');
const avatar = (await read('src/assets/avatar.svg')).toString('base64');

const variants = [
  {
    file: 'public/og-image-zh.png',
    lang: 'zh-CN',
    kicker: '个人主页 / Personal Website',
    title: ['Hello,', 'I’m <strong>Jacky.</strong>'],
    subtitle: ['日常，值得多看一眼。', 'A closer look at the everyday.'],
    domain: 'jackyw.cn',
  },
  {
    file: 'public/og-image-en.png',
    lang: 'en',
    kicker: 'Personal Website',
    title: ['Hello,', 'I’m <strong>Jacky.</strong>'],
    subtitle: ['A closer look at the everyday.'],
    domain: 'jackyw.uk',
  },
];

const html = (variant) => `<!doctype html>
<html lang="${variant.lang}"><head><meta charset="utf-8"><style>
@font-face { font-family: Geist; src: url(data:font/woff2;base64,${fontData}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: Plex; src: url(data:font/woff2;base64,${monoData}) format('woff2'); font-weight: 500; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #111a2b; color: #f4f1eb;
  font-family: Geist, 'PingFang SC', 'Noto Sans CJK SC', 'WenQuanYi Zen Hei', sans-serif;
  display: grid; grid-template-columns: 1fr 300px; gap: 64px; padding: 72px 80px; overflow: hidden; }
.copy { display: flex; flex-direction: column; justify-content: center; }
.kicker, .domain { font-family: Plex, monospace; font-size: 20px; letter-spacing: 0.08em; text-transform: uppercase; }
.kicker { color: #ef6b4d; }
h1 { margin-top: 28px; font-size: 104px; font-weight: 700; line-height: 0.95; letter-spacing: -0.025em; }
h1 span { display: block; }
.subtitle { margin-top: 30px; color: #ef6b4d; font-size: 32px; font-weight: 500; line-height: 1.3; }
.domain { margin-top: auto; color: rgb(244 241 235 / 68%); }
.side { display: flex; flex-direction: column; justify-content: center; }
.side img { width: 300px; height: 300px; border-radius: 4px; }
</style></head><body>
<div class="copy">
  <p class="kicker">${variant.kicker}</p>
  <h1>${variant.title.map((line) => `<span>${line}</span>`).join('')}</h1>
  <div class="subtitle">${variant.subtitle.map((line) => `<p>${line}</p>`).join('')}</div>
</div>
<div class="side">
  <img src="data:image/svg+xml;base64,${avatar}" alt="">
</div>
</body></html>`;

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : undefined,
);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const variant of variants) {
  await page.setContent(html(variant));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL(variant.file, root)) });
  console.log(`Rendered ${variant.file}`);
}
await browser.close();
