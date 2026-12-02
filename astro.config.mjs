// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lct-eg.com',
  output: 'static',
  trailingSlash: 'ignore',
  // CSS goes inline into each page (the CSP allows inline styles), so the first paint
  // does not wait for a stylesheet request (Lighthouse, mobile).
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      // English at the root, Arabic under /ar/; each URL lists its other-language version.
      i18n: { defaultLocale: 'en', locales: { en: 'en', ar: 'ar' } },
      filter: (url) => !/\/404\/?$/.test(url),
      // Match the canonical URLs (src/i18n pathOf): /about, /ar/about; homes stay / and /ar/.
      serialize(item) {
        /** @param {string} u */
        const clean = (u) => {
          const url = new URL(u);
          if (url.pathname !== '/' && url.pathname !== '/ar/') url.pathname = url.pathname.replace(/\/$/, '');
          return url.href;
        };
        item.url = clean(item.url);
        item.links = item.links?.map((l) => ({ ...l, url: clean(l.url) }));
        return item;
      },
    }),
  ],
  // Never inline scripts or assets into the HTML: the Content-Security-Policy in vercel.json
  // allows scripts from this site's own files only ('self'), with no inline scripts.
  vite: { build: { assetsInlineLimit: 0 } },
});
