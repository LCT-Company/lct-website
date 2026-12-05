import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import { ar } from '../src/i18n/ar';
import { pathOf, dirOf } from '../src/i18n';
import { company } from '../src/data/company';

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
    expect(en.footer.legal.name).toBe('LCT for digital solutions');
    expect(ar.footer.legal.name).toBe('ال سى تى للحلول الرقمية');
    expect(en.about.lctForDigitalSolutions).toBe(en.footer.legal.name);
    expect(ar.about.lctForDigitalSolutions).toBe(ar.footer.legal.name);
    expect(en.contact.lctForDigitalSolutions).toBe(en.footer.legal.name);
    expect(ar.contact.lctForDigitalSolutions).toBe(ar.footer.legal.name);
    expect(company.commercialRegister).toBe('314319');
    expect(company.taxRegistration).toBe('774-155-094');
    expect(company.email).toBe('info@lct-eg.com');
    for (const s of [
      en.about.n314319CairoInvestmentOffice,
      ar.about.n314319CairoInvestmentOffice,
      en.privacy.thisWebsiteIsOwned,
      ar.privacy.thisWebsiteIsOwned,
      en.terms.thisWebsiteIsOwned,
      ar.terms.thisWebsiteIsOwned,
    ]) {
      expect(s).toContain(company.commercialRegister);
    }
    for (const s of [
      en.privacy.thisWebsiteIsOwned,
      ar.privacy.thisWebsiteIsOwned,
      en.privacy.youCanAskTo,
      ar.privacy.youCanAskTo,
      en.terms.theseTermsAreGoverned,
      ar.terms.theseTermsAreGoverned,
    ]) {
      expect(s).toContain(company.email);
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
