// Shape of the Privacy policy and Terms of use text (src/i18n/pages/{privacy,terms}.{en,ar}.ts).
// The text is the company-approved version; English and Arabic have the same structure, section by section.

/** One numbered point. `label` is the bold lead-in ("Company:"), `sub` a nested numbered list. */
export interface LegalItem {
  label?: string;
  text: string;
  sub?: string[];
}

/** A paragraph (optionally with a bold lead-in), a numbered list, or a table: `kind` is 'p', 'ol' or 'table'. */
export interface LegalBlock {
  kind: string;
  label?: string;
  text?: string;
  items?: LegalItem[];
  head?: string[];
  rows?: string[][];
}

/** A numbered section: `id` is its anchor (t1…, p1…), `title` its heading without the number. */
export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface PrivacyPage {
  home: string;
  privacyPolicy: string;
  inShortThisWebsite: string;
  onThisPage: string;
  updated: string;
  sections: LegalSection[];
}

export interface TermsPage {
  home: string;
  termsOfUse: string;
  simpleTermsForUsing: string;
  onThisPage: string;
  updated: string;
  sections: LegalSection[];
}

/** Privacy policy of the Expenses Tracker app (src/i18n/pages/appPrivacy.{en,ar}.ts). */
export interface AppPrivacyPage {
  home: string;
  app: string;
  privacyPolicy: string;
  heading: string;
  lead: string;
  onThisPage: string;
  updated: string;
  sections: LegalSection[];
}
