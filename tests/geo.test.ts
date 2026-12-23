import { describe, expect, it } from 'vitest';
import { faq } from '../src/i18n/faq';
import { pageJsonLd, servicesOf } from '../src/lib/seo';
import { llmsTxt, llmsFullTxt } from '../src/lib/llms';
import { company } from '../src/data/company';
import type { PageKey } from '../src/i18n';

type Node = Record<string, unknown>;
const graphOf = (page: PageKey, lang: 'en' | 'ar') => pageJsonLd(page, lang, 'Title')['@graph'] as Node[];

describe('faq (AEO)', () => {
  it('asks the same number of questions in English and Arabic', () => {
    expect(faq.ar.items.length).toBe(faq.en.items.length);
    expect(faq.en.items.length).toBeGreaterThanOrEqual(8);
  });

  it('has no empty or tagged text, and Arabic text on Arabic answers', () => {
    for (const lang of ['en', 'ar'] as const) {
      for (const { q, a } of faq[lang].items) {
        expect(q.length).toBeGreaterThan(5);
        expect(a.length).toBeGreaterThan(20);
        expect(a).not.toMatch(/<|>/);
      }
    }
    for (const { q } of faq.ar.items) expect(q).toMatch(/[؀-ۿ]/);
  });

  it('gives the registration numbers and email exactly', () => {
    for (const lang of ['en', 'ar'] as const) {
      const all = faq[lang].items.map((i) => i.a).join(' ');
      expect(all).toContain(company.commercialRegister);
      expect(all).toContain(company.taxRegistration);
      expect(all).toContain(company.email);
      expect(all).not.toMatch(/Guard|الحرس/);
    }
  });
});

describe('pageJsonLd', () => {
  it('puts the company, website and page on every indexable page', () => {
    for (const page of ['home', 'about', 'services', 'brands', 'contact', 'privacy', 'terms'] as const) {
      const types = graphOf(page, 'en').map((n) => n['@type']);
      expect(types).toContain('Organization');
      expect(types).toContain('WebSite');
      expect(types.some((t) => /Page$/.test(String(t)))).toBe(true);
    }
  });

  it('matches the FAQPage to the questions shown on Services, word for word', () => {
    for (const lang of ['en', 'ar'] as const) {
      const page = graphOf('services', lang).find((n) => n['@type'] === 'FAQPage') as Node;
      const qs = (page.mainEntity as Node[]).map((q) => q.name);
      expect(qs).toEqual(faq[lang].items.map((i) => i.q));
    }
    expect(graphOf('about', 'en').some((n) => n['@type'] === 'FAQPage')).toBe(false);
  });

  it('lists the four practices on Services only', () => {
    expect(graphOf('services', 'ar').filter((n) => n['@type'] === 'Service')).toHaveLength(4);
    expect(servicesOf('en').map((s) => s.id)).toEqual(['ai', 'marketing', 'web', 'consulting']);
  });

  it('gives inner pages the breadcrumb they show, and the home page none', () => {
    const about = graphOf('about', 'ar').find((n) => n['@type'] === 'AboutPage') as Node;
    expect(JSON.stringify(about.breadcrumb)).toContain('https://lct-eg.com/ar/about');
    const policy = graphOf('appPrivacy', 'en').find((n) => n['@type'] === 'WebPage') as Node;
    const trail = (policy.breadcrumb as { itemListElement: Node[] }).itemListElement;
    expect(trail.map((c) => c.item)).toEqual([
      'https://lct-eg.com/',
      'https://lct-eg.com/expenses-tracker',
      'https://lct-eg.com/expenses-tracker/privacy',
    ]);
    const home = graphOf('home', 'en').find((n) => n['@type'] === 'WebPage') as Node;
    expect(home.breadcrumb).toBeUndefined();
  });

  it('has no telephone and carries the D-U-N-S number', () => {
    const json = JSON.stringify(pageJsonLd('home', 'en', 'Title'));
    expect(json).not.toMatch(/telephone/i);
    expect(json).toContain('849222875');
  });
});

describe('llms.txt (GEO)', () => {
  it('starts with the H1 and summary that llmstxt.org expects', () => {
    const txt = llmsTxt();
    expect(txt.startsWith('# LCT')).toBe(true);
    expect(txt).toMatch(/\n> .{40,}\n/);
  });

  it('links every page in both languages and only to lct-eg.com', () => {
    const txt = llmsTxt();
    for (const p of ['/about', '/services', '/brands', '/contact', '/ar/', '/ar/about', '/ar/contact']) {
      expect(txt).toContain(`https://lct-eg.com${p})`);
    }
    for (const m of txt.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) expect(m[1]).toMatch(/^https:\/\/lct-eg\.com\//);
  });

  it('has the full text in both languages, with every question', () => {
    const full = llmsFullTxt();
    for (const lang of ['en', 'ar'] as const) for (const { q } of faq[lang].items) expect(full).toContain(q);
    expect(full).not.toMatch(/<br|<bdi/);
  });
});
