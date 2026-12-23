import { describe, expect, it } from 'vitest';
import { descriptionOf, organizationJsonLd } from '../src/lib/seo';
import type { PageKey } from '../src/i18n';

const pages: PageKey[] = ['home', 'about', 'services', 'brands', 'contact', 'privacy', 'terms', 'app', 'appPrivacy', '404'];

describe('descriptionOf', () => {
  it('gives every page a description in both languages', () => {
    for (const p of pages) {
      for (const lang of ['en', 'ar'] as const) {
        expect(descriptionOf(p, lang).length, `${p} ${lang}`).toBeGreaterThan(40);
      }
    }
  });

  it('uses Arabic text on Arabic pages', () => {
    expect(descriptionOf('home', 'ar')).toMatch(/[؀-ۿ]/);
  });
});

describe('organizationJsonLd', () => {
  const org = organizationJsonLd();

  it('names the company exactly as registered', () => {
    expect(org.legalName).toBe('LCT for digital solutions');
    expect(org.name).toBe('LCT');
    expect(org.url).toBe('https://lct-eg.com');
    expect(org.email).toBe('info@lct-eg.com');
  });

  it('has no phone number and no landmark in the address', () => {
    const json = JSON.stringify(org);
    expect(json).not.toMatch(/telephone/i);
    expect(json).not.toMatch(/Guard/i);
    expect(org.address.addressCountry).toBe('EG');
  });
});
