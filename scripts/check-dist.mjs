// Checks the built site in dist/ before deploy. Run after `npm run build`: npm run check:dist
// Fails if any page breaks a rule the Content-Security-Policy or SEO plan depends on.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) pages.push(p);
  }
};
walk(dist);

const problems = [];
const must = (ok, page, what) => ok || problems.push(`${page.replace(dist, '')}: ${what}`);

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const rel = page.replace(dist, '');
  // Inline scripts are blocked by the CSP (script-src 'self'); JSON-LD is data, not a script.
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>/g)].filter(
    (m) => !/type="application\/ld\+json"/.test(m[1]),
  );
  must(inline.length === 0, page, 'has an inline <script> (blocked by the CSP)');
  must(!/\son[a-z]+="/i.test(html), page, 'has an inline event handler (blocked by the CSP)');
  must(!/<(script|link|img)[^>]+(src|href)="https?:\/\/(?!lct-eg\.com)/i.test(html), page, 'loads a file from another site');
  must(/<meta name="description" content="[^"]{40,}"/.test(html), page, 'has no meta description');
  must(/<meta property="og:image" content="https:\/\/lct-eg\.com\/og-(en|ar)\.png"/.test(html), page, 'has no og:image');
  must(/<html lang="(en|ar)" dir="(ltr|rtl)"/.test(html), page, 'has no lang and dir on <html>');
  must(([...html.matchAll(/<h1\b/g)]).length === 1, page, 'does not have exactly one <h1>');
  // Every indexable page carries one valid schema.org graph with the company in it.
  if (!/<meta name="robots" content="noindex"/.test(html)) {
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)];
    must(ld.length === 1, page, 'does not have exactly one JSON-LD block');
    if (ld.length === 1) {
      try {
        const graph = JSON.parse(ld[0][1])['@graph'] ?? [];
        must(graph.some((n) => n['@type'] === 'Organization' && n.legalName === 'LCT for digital solutions'), page, 'JSON-LD has no Organization');
        must(graph.some((n) => /Page$/.test(n['@type'])), page, 'JSON-LD has no WebPage');
        if (rel === 'expenses-tracker/index.html' || rel === 'ar/expenses-tracker/index.html') {
          must(graph.some((n) => n['@type'] === 'MobileApplication'), page, 'JSON-LD has no MobileApplication');
          must(graph.some((n) => n['@type'] === 'FAQPage'), page, 'JSON-LD has no FAQPage');
        }
      } catch {
        must(false, page, 'JSON-LD does not parse');
      }
    }
  }
  must(!/Draft\. Needs review|مسودة، تحتاج مراجعة/.test(html), page, 'shows the Draft note in a production build');
}

for (const f of ['robots.txt', 'sitemap-index.xml', 'og-en.png', 'og-ar.png', '404.html', 'llms.txt', 'llms-full.txt', 'expenses-tracker/llms.txt']) {
  must(existsSync(join(dist, f)), f, 'is missing');
}
for (const f of ['favicon.svg', 'apple-touch-icon.png', 'icon-512.png']) {
  const buf = readFileSync(join(dist, f));
  must(!buf.includes(Buffer.from('c2pa')), f, 'contains embedded C2PA provenance metadata');
}

// GEO: robots.txt points AI assistants to llms.txt and blocks nobody.
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
must(!/^Disallow:\s*\/\s*$/m.test(robots), 'robots.txt', 'blocks the whole site');
must(robots.includes('llms.txt'), 'robots.txt', 'does not mention llms.txt');
must(robots.includes('expenses-tracker/llms.txt'), 'robots.txt', 'does not mention expenses-tracker/llms.txt');

const appLlmsPath = join(dist, 'expenses-tracker/llms.txt');
if (existsSync(appLlmsPath)) {
  const appLlms = readFileSync(appLlmsPath, 'utf8');
  must(appLlms.includes('Expenses Tracker') && appLlms.includes('LCT'), 'expenses-tracker/llms.txt', 'is missing Expenses Tracker or LCT');
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`check-dist: ${pages.length} pages OK`);
