import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import { ar } from '../src/i18n/ar';
import { pathOf, dirOf } from '../src/i18n';

/** Every key path in a nested object, e.g. "nav.home". */
function keys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

describe('i18n', () => {
  it('has the same keys in English and Arabic', () => {
    expect(keys(ar).sort()).toEqual(keys(en).sort());
  });

  it('has no empty strings', () => {
    for (const dict of [en, ar]) {
      for (const k of keys(dict)) {
        const v = k.split('.').reduce<unknown>((o, p) => (o as Record<string, unknown>)[p], dict);
        expect(v, k).not.toBe('');
      }
    }
  });

  it('writes the legal name and registration numbers exactly', () => {
    expect(en.footer.legalLine).toContain('LCT for digital solutions');
    expect(ar.footer.legalLine).toContain('ال سى تى للحلول الرقمية');
    for (const line of [en.footer.legalLine, ar.footer.legalLine]) {
      expect(line).toContain('314319');
      expect(line).toContain('774-155-094');
    }
  });
});

describe('pathOf', () => {
  it('builds English and Arabic paths', () => {
    expect(pathOf('home', 'en')).toBe('/');
    expect(pathOf('home', 'ar')).toBe('/ar/');
    expect(pathOf('about', 'en')).toBe('/about');
    expect(pathOf('about', 'ar')).toBe('/ar/about');
    expect(pathOf('services', 'ar', 'ai')).toBe('/ar/services#ai');
  });

  it('sets direction by language', () => {
    expect(dirOf('ar')).toBe('rtl');
    expect(dirOf('en')).toBe('ltr');
  });
});
