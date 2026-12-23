import { en } from './en';
import { ar } from './ar';

export type Lang = 'en' | 'ar';
type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<typeof en>;

export const dicts: Record<Lang, Dict> = { en, ar };
export const t = (lang: Lang): Dict => dicts[lang];
export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

export type PageKey = 'home' | 'about' | 'services' | 'brands' | 'contact' | 'privacy' | 'terms' | 'app' | 'appPrivacy' | '404';

const slugs: Record<PageKey, string> = {
  home: '',
  about: 'about',
  services: 'services',
  brands: 'brands',
  contact: 'contact',
  privacy: 'privacy',
  terms: 'terms',
  app: 'expenses-tracker',
  appPrivacy: 'expenses-tracker/privacy',
  '404': '404',
};

/** Path of a page in a language: en → /about, ar → /ar/about; home → / and /ar/. */
export function pathOf(page: PageKey, lang: Lang, hash = ''): string {
  const slug = slugs[page];
  const base = lang === 'ar' ? (slug ? `/ar/${slug}` : '/ar/') : slug ? `/${slug}` : '/';
  return hash ? `${base}#${hash}` : base;
}
