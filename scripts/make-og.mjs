// Renders the Open Graph images (1200×630) for each language into public/og-<lang>.png.
// Run when the tagline or the logo changes: node scripts/make-og.mjs
// Needs Playwright with Chromium (not a project dependency; uses the one installed on the machine).
// Ink ground, the LCT logo, the tagline and the orange square (PLAN.md section 9). Brand tokens only.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
// Fonts are inlined as data URLs: a page set with setContent cannot load file:// URLs.
const file = (p) => `data:font/woff2;base64,${readFileSync(new URL(p, root)).toString('base64')}`;
const tokens = readFileSync(new URL('brand/lct-tokens.css', root), 'utf8');
const logo = readFileSync(new URL('brand/lct-logo-dark.svg', root), 'utf8');

// The tagline is read from src/i18n (site.tagline), so the copy lives in one place.
const read = (lang) => {
  const src = readFileSync(new URL(`src/i18n/${lang}.ts`, root), 'utf8');
  return { tagline: src.match(/tagline: '([^']+)'/)[1] };
};

const fonts = `
@font-face{font-family:"IBM Plex Sans";font-weight:400;src:url(${file('node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2')})}
@font-face{font-family:"IBM Plex Sans";font-weight:700;src:url(${file('node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2')})}
@font-face{font-family:"IBM Plex Sans Arabic";font-weight:400;src:url(${file('node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2')})}
@font-face{font-family:"IBM Plex Sans Arabic";font-weight:700;src:url(${file('node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2')})}`;

const page = (lang, { tagline }) => `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
${tokens}${fonts}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:var(--lct-ink);color:var(--lct-paper);
  font-family:${lang === 'ar' ? '"IBM Plex Sans Arabic",' : ''}"IBM Plex Sans",sans-serif;
  padding:88px 96px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.logo svg{height:72px;width:auto;display:block}
h1{font-size:${lang === 'ar' ? 76 : 80}px;font-weight:700;line-height:1.15;letter-spacing:${lang === 'ar' ? '0' : '-.02em'};max-width:18ch;margin-bottom:28px}
.sq{display:inline-block;width:.26em;height:.26em;background:var(--lct-signal);margin-inline-start:.08em}
p{font-size:26px;color:var(--lct-on-ink-muted);display:flex;gap:16px}
p bdi{direction:ltr}
</style></head><body>
<div class="logo">${logo}</div>
<div><h1>${tagline.replace(/([.،]) /, "$1<br>")}<span class="sq"></span></h1>
<p><bdi>lct-eg.com</bdi></p></div>
</body></html>`;

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const lang of ['en', 'ar']) {
  await tab.setContent(page(lang, read(lang)), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: new URL(`public/og-${lang}.png`, root).pathname });
  console.log(`public/og-${lang}.png`);
}
await browser.close();
