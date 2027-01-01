import type { Lang } from '../i18n';

/** The Expenses Tracker listing on Google Play, opened in the page's language. */
export const playUrl = (lang: Lang) =>
  `https://play.google.com/store/apps/details?id=com.lcteg.expensestracker&hl=${lang}`;
