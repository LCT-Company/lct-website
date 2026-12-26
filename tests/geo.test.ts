import { describe, expect, it } from 'vitest';
import { faq } from '../src/i18n/faq';
import { appFaq } from '../src/i18n/appFaq';
import { pageJsonLd, servicesOf } from '../src/lib/seo';
import { llmsTxt, llmsFullTxt, expensesTrackerLlmsTxt } from '../src/lib/llms';
import { company } from '../src/data/company';
import type { PageKey } from '../src/i18n';

type Node = Record<string, unknown>;
const graphOf = (page: PageKey, lang: 'en' | 'ar') => pageJsonLd(page, lang, 'Title')['@graph'] as Node[];

describe('faq (AEO)', () => {
  it('asks the same number of questions in English and Arabic', () => {
    expect(faq.ar.items.length).toBe(faq.en.items.length);
    expect(faq.en.items.length).toBeGreaterThanOrEqual(12);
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

  it('covers Saloony before Expenses Tracker in company FAQ', () => {
    for (const lang of ['en', 'ar'] as const) {
      const qs = faq[lang].items.map((i) => i.q);
      const saloonyIdx = qs.findIndex((q) => q.includes('Saloony'));
      const appIdx = qs.findIndex((q) => q.includes('Expenses Tracker'));
      expect(saloonyIdx).toBeGreaterThan(-1);
      expect(appIdx).toBeGreaterThan(saloonyIdx);
    }
  });
});

describe('appFaq (Expenses Tracker AEO)', () => {
  it('asks the same number of questions in English and Arabic (>=10)', () => {
    expect(appFaq.ar.items.length).toBe(appFaq.en.items.length);
    expect(appFaq.en.items.length).toBeGreaterThanOrEqual(10);
  });

  it('has clean plain text with no HTML tags or markdown links and Arabic text in Arabic', () => {
    for (const lang of ['en', 'ar'] as const) {
      for (const { q, a } of appFaq[lang].items) {
        expect(q.length).toBeGreaterThan(5);
        expect(a.length).toBeGreaterThan(20);
        expect(a).not.toMatch(/<|>|\]\(http/);
      }
    }
    for (const { q, a } of appFaq.ar.items) {
      expect(q).toMatch(/[؀-ۿ]/);
      expect(a).toMatch(/[؀-ۿ]/);
    }
  });

  it('states key product and privacy facts clearly', () => {
    for (const lang of ['en', 'ar'] as const) {
      const all = appFaq[lang].items.map((i) => i.a).join(' ');
      expect(all).toContain('Google Sheet');
      expect(all).toContain('drive.file');
      expect(all).toContain('Limited Use');
      expect(all).toContain(company.email);
      expect(all).not.toMatch(/Guard|الحرس/);
    }
  });
});

describe('pageJsonLd', () => {
  it('puts the company, website and page on every indexable page', () => {
    for (const page of ['home', 'about', 'services', 'brands', 'contact', 'privacy', 'terms', 'app', 'appPrivacy'] as const) {
      const types = graphOf(page, 'en').map((n) => n['@type']);
      expect(types).toContain('Organization');
      expect(types).toContain('WebSite');
      expect(types.some((t) => /Page$/.test(String(t)))).toBe(true);
    }
  });

  it('lists Saloony first and Expenses Tracker second in Organization.brand and includes areaServed', () => {
    const org = graphOf('home', 'en').find((n) => n['@type'] === 'Organization') as Node;
    const brands = org.brand as Node[];
    expect(brands.map((b) => b.name)).toEqual(['Saloony', 'Expenses Tracker']);
    expect(brands[1]['@id']).toBe('https://lct-eg.com/brands#expenses-tracker');
    expect(org.areaServed).toEqual({ '@type': 'Country', name: 'Egypt' });
    expect(org.knowsLanguage).toEqual(['English', 'Arabic']);
  });

  it('adds ItemList on Brands with Saloony at position 1 and Expenses Tracker at position 2', () => {
    for (const lang of ['en', 'ar'] as const) {
      const list = graphOf('brands', lang).find((n) => n['@type'] === 'ItemList') as Node;
      const items = list.itemListElement as Array<{ position: number; item: Node }>;
      expect(items).toHaveLength(2);
      expect(items[0].position).toBe(1);
      expect(items[0].item.name).toBe('Saloony');
      expect(items[1].position).toBe(2);
      expect(items[1].item['@type']).toBe('MobileApplication');
      expect(items[1].item.name).toBe('Expenses Tracker');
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

  it('adds MobileApplication and matching FAQPage on Expenses Tracker', () => {
    for (const lang of ['en', 'ar'] as const) {
      const graph = graphOf('app', lang);
      const mobile = graph.find((n) => n['@type'] === 'MobileApplication') as Node;
      expect(mobile['@id']).toBe('https://lct-eg.com/expenses-tracker#app');
      expect(mobile.brand).toEqual({ '@id': 'https://lct-eg.com/brands#expenses-tracker' });
      expect(mobile.name).toBe('Expenses Tracker');
      expect(mobile.applicationCategory).toBe('FinanceApplication');
      expect(mobile.operatingSystem).toBe('Android');
      expect(Array.isArray(mobile.featureList)).toBe(true);
      expect((mobile.featureList as string[]).length).toBe(6);

      const faqPage = graph.find((n) => n['@type'] === 'FAQPage') as Node;
      const qs = (faqPage.mainEntity as Node[]).map((q) => q.name);
      expect(qs).toEqual(appFaq[lang].items.map((i) => i.q));
    }
  });

  it('lists the four practices on Services only', () => {
    expect(graphOf('services', 'ar').filter((n) => n['@type'] === 'Service')).toHaveLength(4);
    expect(servicesOf('en').map((s) => s.id)).toEqual(['ai', 'marketing', 'web', 'consulting']);
  });

  it('gives inner pages the breadcrumb they show, and the home page none', () => {
    const about = graphOf('about', 'ar').find((n) => n['@type'] === 'AboutPage') as Node;
    expect(JSON.stringify(about.breadcrumb)).toContain('https://lct-eg.com/ar/about');
    const app = graphOf('app', 'en').find((n) => n['@type'] === 'WebPage') as Node;
    const appTrail = (app.breadcrumb as { itemListElement: Node[] }).itemListElement;
    expect(appTrail.map((c) => c.item)).toEqual([
      'https://lct-eg.com/',
      'https://lct-eg.com/brands',
      'https://lct-eg.com/expenses-tracker',
    ]);
    const policy = graphOf('appPrivacy', 'en').find((n) => n['@type'] === 'WebPage') as Node;
    const trail = (policy.breadcrumb as { itemListElement: Node[] }).itemListElement;
    expect(trail.map((c) => c.item)).toEqual([
      'https://lct-eg.com/',
      'https://lct-eg.com/brands',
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
  it('starts with the H1 and summary that llmstxt.org expects, listing Saloony before Expenses Tracker', () => {
    const txt = llmsTxt();
    expect(txt.startsWith('# LCT')).toBe(true);
    expect(txt).toMatch(/\n> .{40,}\n/);
    expect(txt.indexOf('Saloony')).toBeGreaterThan(-1);
    expect(txt.indexOf('Expenses Tracker')).toBeGreaterThan(txt.indexOf('Saloony'));
    expect(txt).toContain('https://lct-eg.com/expenses-tracker/llms.txt');
  });

  it('links every page in both languages and only to lct-eg.com', () => {
    const txt = llmsTxt();
    for (const p of ['/about', '/services', '/brands', '/contact', '/expenses-tracker', '/ar/', '/ar/about', '/ar/contact', '/ar/expenses-tracker']) {
      expect(txt).toContain(`https://lct-eg.com${p})`);
    }
    for (const m of txt.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) expect(m[1]).toMatch(/^https:\/\/lct-eg\.com\//);
  });

  it('has the full text in both languages, Saloony before Expenses Tracker, with every company and app question', () => {
    const full = llmsFullTxt();
    expect(full.indexOf('#### 1. Saloony')).toBeGreaterThan(-1);
    expect(full.indexOf('#### 2. Expenses Tracker')).toBeGreaterThan(full.indexOf('#### 1. Saloony'));
    for (const lang of ['en', 'ar'] as const) {
      for (const { q } of faq[lang].items) expect(full).toContain(q);
      for (const { q } of appFaq[lang].items) expect(full).toContain(q);
    }
    expect(full).not.toMatch(/<br|<bdi/);
  });

  it('builds a dedicated bilingual /expenses-tracker/llms.txt guide', () => {
    const appTxt = expensesTrackerLlmsTxt();
    expect(appTxt.startsWith('# Expenses Tracker')).toBe(true);
    expect(appTxt).toMatch(/\n> .{40,}\n/);
    for (const lang of ['en', 'ar'] as const) {
      for (const { q } of appFaq[lang].items) expect(appTxt).toContain(q);
    }
    expect(appTxt).not.toMatch(/<br|<bdi/);
    for (const m of appTxt.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) expect(m[1]).toMatch(/^https:\/\/lct-eg\.com\//);
  });
});
