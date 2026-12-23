import { describe, expect, it } from 'vitest';
import { legalHtml } from '../src/lib/legal';
import { en } from '../src/i18n/en';
import { ar } from '../src/i18n/ar';
import type { LegalSection } from '../src/i18n/legal';

type Doc = { updated: string; sections: LegalSection[] };

const allText = (page: Doc) =>
  page.sections
    .flatMap((s) => [
      s.title,
      ...s.blocks.flatMap((b) => [
        b.label ?? '',
        b.text ?? '',
        ...(b.items ?? []).flatMap((i) => [i.label ?? '', i.text, ...(i.sub ?? [])]),
        ...(b.head ?? []),
        ...(b.rows ?? []).flat(),
      ]),
    ])
    .join('\n');

describe('legalHtml', () => {
  it('escapes the text and wraps the email, the site address and the tax number', () => {
    expect(legalHtml('Write to info@lct-eg.com <now>')).toBe(
      'Write to <bdi class="email">info@lct-eg.com</bdi> &lt;now&gt;',
    );
    expect(legalHtml('الموقع lct-eg.com ونسخته lct-eg.com/ar/، رقم 774-155-094')).toBe(
      'الموقع <bdi class="email">lct-eg.com</bdi> ونسخته <bdi class="email">lct-eg.com/ar/</bdi>، رقم <bdi class="email">774-155-094</bdi>',
    );
  });

  it('turns [words](https://…) into a link, and nothing else', () => {
    expect(legalHtml('See [the policy](https://example.com/a?b=1).')).toBe(
      'See <a href="https://example.com/a?b=1">the policy</a>.',
    );
    for (const s of ['[x](javascript:alert(1))', '[x](http://example.com)', '[x](https://a" onclick="b)']) {
      expect(legalHtml(s)).not.toContain('<a ');
    }
  });

  it('leaves plain text unchanged', () => {
    expect(legalHtml('No address here.')).toBe('No address here.');
  });
});

describe('legal pages', () => {
  it('have the same sections in English and Arabic', () => {
    for (const page of ['privacy', 'terms'] as const) {
      const shape = (p: Doc) =>
        p.sections.map((s) => [s.id, s.blocks.map((b) => [b.kind, b.items?.length ?? 0, b.rows?.length ?? 0])]);
      expect(shape(ar[page])).toEqual(shape(en[page]));
      expect(en[page].sections.map((s) => s.id)).toEqual(
        en[page].sections.map((_, i) => `${page[0]}${i + 1}`),
      );
    }
  });

  it('name the company register and email, and no draft wording', () => {
    for (const page of [en.privacy, ar.privacy, en.terms, ar.terms] as Doc[]) {
      const text = allText(page);
      expect(text).toContain('314319');
      expect(text).toContain('info@lct-eg.com');
      expect(text).not.toMatch(/draft|مسودة/i);
      expect(page.updated).toMatch(/2026/);
    }
    for (const page of [en.terms, ar.terms] as Doc[]) expect(allText(page)).toContain('774-155-094');
  });
});

describe('Expenses Tracker privacy policy', () => {
  const shape = (p: Doc) =>
    p.sections.map((s) => [s.id, s.blocks.map((b) => [b.kind, b.items?.length ?? 0])]);

  it('has the same sections in English and Arabic', () => {
    expect(shape(ar.appPrivacy)).toEqual(shape(en.appPrivacy));
    expect(en.appPrivacy.sections.map((s) => s.id)).toEqual(en.appPrivacy.sections.map((_, i) => `a${i + 1}`));
  });

  it('names the app, the company and the email, and links what Google asks for', () => {
    for (const d of [en, ar]) {
      const text = allText(d.appPrivacy);
      expect(d.appPrivacy.heading).toContain(d.app.name);
      expect(text).toContain(d.footer.legal.name);
      expect(text).toContain('info@lct-eg.com');
      expect(text).toContain('Limited Use');
      for (const url of [
        'https://developers.google.com/terms/api-services-user-data-policy',
        'https://policies.google.com/privacy',
        'https://myaccount.google.com/connections',
      ]) {
        expect(text).toContain(`](${url})`);
      }
      expect(text).not.toMatch(/draft|مسودة|publication date|تاريخ النشر/i);
      expect(d.appPrivacy.updated).toMatch(/2026/);
    }
  });
});
