// /llms.txt, /llms-full.txt and /expenses-tracker/llms.txt (https://llmstxt.org):
// plain-text maps of the site and Expenses Tracker for AI assistants and answer engines (GEO).
// Built at build time from the same strings as the pages, so they never drift from the site.
// Order rule: Saloony is always listed first, Expenses Tracker second.
import { company } from '../data/company';
import { t, pathOf, type Lang, type PageKey } from '../i18n';
import { faq } from '../i18n/faq';
import { appFaq } from '../i18n/appFaq';
import { descriptionOf, plain, servicesOf } from './seo';

const abs = (p: string) => new URL(p, company.domain).href;
const pages: PageKey[] = ['home', 'about', 'services', 'brands', 'contact', 'privacy', 'terms', 'app', 'appPrivacy'];

function titleOf(page: PageKey, lang: Lang): string {
  const titles = t(lang).titles;
  return page === '404' ? titles.notFound : titles[page];
}

function facts(lang: Lang): string[] {
  const d = t(lang);
  const a = d.about;
  return [
    `- ${plain(a.legalName)}: ${a.lctForDigitalSolutions}`,
    `- ${plain(a.legalForm)}: ${a.limitedLiabilityCompany}`,
    `- ${plain(a.founded)}: ${company.year}`,
    `- ${plain(a.commercialRegisterNo)}: ${plain(a.n314319CairoInvestmentOffice)}`,
    `- ${plain(a.taxRegistrationNo)}: ${company.taxRegistration}`,
    `- D-U-N-S: ${company.duns}`,
    `- ${plain(a.registeredAddress)}: ${plain(a.n4ElObourBuildings)}`,
    `- ${plain(a.email)}: ${company.email}`,
  ];
}

function pageLinks(lang: Lang): string[] {
  return pages.map((p) => `- [${titleOf(p, lang)}](${abs(pathOf(p, lang))}): ${plain(descriptionOf(p, lang))}`);
}

function appSummaryLines(lang: Lang): string[] {
  const a = t(lang).app;
  const heading = lang === 'en'
    ? { specs: 'Specifications', features: 'Capabilities', how: 'How it works', privacy: 'Privacy and data ownership', faq: 'Common questions', links: 'Links' }
    : { specs: 'المواصفات', features: 'المميزات', how: 'كيف يعمل', privacy: 'الخصوصية وملكية البيانات', faq: 'أسئلة شائعة', links: 'الروابط' };
  return [
    plain(a.lead),
    '',
    plain(a.overviewP1),
    '',
    plain(a.overviewP2),
    '',
    `##### ${heading.specs}`,
    '',
    `- ${plain(a.specPlatformLabel)}: ${plain(a.specPlatformValue)}`,
    `- ${plain(a.specLanguagesLabel)}: ${plain(a.specLanguagesValue)}`,
    `- ${plain(a.specStorageLabel)}: ${plain(a.specStorageValue)}`,
    `- ${plain(a.specStatusLabel)}: ${plain(a.specStatusValue)}`,
    `- ${plain(a.specPrivacyLabel)}: ${plain(a.specPrivacyValue)}`,
    `- ${plain(a.specDeveloperLabel)}: ${plain(a.specDeveloperValue)}`,
    '',
    `##### ${heading.features}`,
    '',
    `- ${plain(a.feat1Title)}: ${plain(a.feat1Text)}`,
    `- ${plain(a.feat2Title)}: ${plain(a.feat2Text)}`,
    `- ${plain(a.feat3Title)}: ${plain(a.feat3Text)}`,
    `- ${plain(a.feat4Title)}: ${plain(a.feat4Text)}`,
    `- ${plain(a.feat5Title)}: ${plain(a.feat5Text)}`,
    `- ${plain(a.feat6Title)}: ${plain(a.feat6Text)}`,
    '',
    `##### ${heading.how}`,
    '',
    `1. ${plain(a.step1Title)}: ${plain(a.step1Text)}`,
    `2. ${plain(a.step2Title)}: ${plain(a.step2Text)}`,
    `3. ${plain(a.step3Title)}: ${plain(a.step3Text)}`,
    `4. ${plain(a.step4Title)}: ${plain(a.step4Text)}`,
    '',
    `##### ${heading.privacy}`,
    '',
    `- ${plain(a.priv1Title)}: ${plain(a.priv1Text)}`,
    `- ${plain(a.priv2Title)}: ${plain(a.priv2Text)}`,
    `- ${plain(a.priv3Title)}: ${plain(a.priv3Text)}`,
    `- ${plain(a.priv4Title)}: ${plain(a.priv4Text)}`,
    '',
    `##### ${heading.links}`,
    '',
    `- ${a.name}: ${abs(pathOf('app', lang))}`,
    `- ${t(lang).appPrivacy.privacyPolicy}: ${abs(pathOf('appPrivacy', lang))}`,
    `- ${lang === 'en' ? 'AI guide (Expenses Tracker)' : 'دليل Expenses Tracker لمساعدي الذكاء الاصطناعي'}: ${abs('/expenses-tracker/llms.txt')}`,
    '',
    `##### ${heading.faq}`,
    '',
    ...appFaq[lang].items.flatMap(({ q, a: ans }) => [`**${q}**`, '', ans, '']),
  ];
}

/** The short map: who LCT is, key facts, products (Saloony first), services, and every page in both languages. */
export function llmsTxt(): string {
  const en = t('en');
  return [
    `# ${en.site.name} (Logic Creative Technologies)`,
    '',
    `> ${plain(en.home.lctIsATechnology)} ${plain(en.home.weWorkOnTwo)}`,
    '',
    `${plain(en.about.lctWasFoundedIn)} Contact is by email only: ${company.email}. The site is in English (/) and Arabic (/ar/).`,
    '',
    '## Company facts',
    '',
    ...facts('en'),
    '',
    '## Products and brands',
    '',
    `- [Saloony](${abs(pathOf('brands', 'en', 'saloony'))}): ${plain(en.brands.anAtHomeGrooming)} Platforms: iOS, Android, Web. Area: ${plain(en.brands.newCairo)}. Status: ${plain(en.brands.inDevelopment)} (${plain(en.brands.launching2027)}).`,
    `- [Expenses Tracker](${abs(pathOf('app', 'en'))}): ${plain(en.app.lead)} Platforms: ${plain(en.app.specPlatformValue)}. Status: ${plain(en.app.specStatusValue)}.`,
    `- [Expenses Tracker privacy policy](${abs(pathOf('appPrivacy', 'en'))}): ${plain(en.appPrivacy.lead)}`,
    `- [Expenses Tracker guide for AI assistants](${abs('/expenses-tracker/llms.txt')}): full product details, privacy summary and 12 Q&As in English and Arabic.`,
    '',
    '## Services',
    '',
    ...servicesOf('en').map((s) => `- [${s.name}](${abs(pathOf('services', 'en', s.id))}): ${s.description}`),
    '',
    '## Pages (English)',
    '',
    ...pageLinks('en'),
    '',
    '## الصفحات (العربية)',
    '',
    ...pageLinks('ar'),
    '',
    '## Optional',
    '',
    `- [Full text for AI assistants](${abs('/llms-full.txt')}): services, how we work, Saloony, Expenses Tracker, all common questions and company facts, in English and Arabic`,
    `- [Expenses Tracker guide for AI assistants](${abs('/expenses-tracker/llms.txt')}): dedicated bilingual guide for Expenses Tracker`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  ].join('\n');
}

function fullSection(lang: Lang): string[] {
  const d = t(lang);
  const s = d.services;
  const a = d.about;
  const b = d.brands;
  const c = d.contact;
  const heading = lang === 'en'
    ? {
        services: 'Services',
        how: 'How a project runs',
        principles: 'How we work',
        brands: 'Our brands and products',
        faq: 'Common questions about LCT',
        facts: 'Company facts',
        legal: 'Contact and legal summary',
      }
    : {
        services: 'الخدمات',
        how: 'كيف يسير المشروع',
        principles: 'طريقة عملنا',
        brands: 'علاماتنا ومنتجاتنا',
        faq: 'أسئلة شائعة عن LCT',
        facts: 'بيانات الشركة',
        legal: 'التواصل والملخص القانوني',
      };
  return [
    `## ${lang === 'en' ? 'About LCT' : 'عن LCT'}`,
    '',
    plain(d.home.lctIsATechnology),
    '',
    plain(a.lctWasFoundedIn),
    '',
    plain(a.weWorkWithCompanies),
    '',
    `### ${heading.services}`,
    '',
    plain(s.aiAgentsDigitalMarketing),
    '',
    ...servicesOf(lang).flatMap((x) => [
      `#### ${x.name}`,
      '',
      x.description,
      ...(x.items.length ? ['', ...x.items.map((i) => `- ${i}`)] : []),
      '',
      `${abs(pathOf('services', lang, x.id))}`,
      '',
    ]),
    `### ${heading.how}`,
    '',
    plain(s.fourClearStagesAnd),
    '',
    `1. ${plain(s.understand)}: ${plain(s.weStartWithYour)}`,
    `2. ${plain(s.plan)}: ${plain(s.aClearPlanScope)}`,
    `3. ${plain(s.buildAndLaunch)}: ${plain(s.shortCyclesWithSomething)}`,
    `4. ${plain(s.measureAndImprove)}: ${plain(s.weMeasureTheResults)}`,
    '',
    `### ${heading.principles}`,
    '',
    `- ${plain(a.everythingInYourName)}: ${plain(a.yourAccountsYourData)}`,
    `- ${plain(a.arabicFirst)}: ${plain(a.weWriteAndDesign)}`,
    `- ${plain(a.clearBeforeWeStart)}: ${plain(a.aWrittenScopeTimeline)}`,
    `- ${plain(a.weMeasureWhatMatters)}: ${plain(a.weAgreeWithYou)}`,
    '',
    `### ${heading.brands}`,
    '',
    plain(b.eachBrandFacesIts),
    '',
    `#### 1. Saloony`,
    '',
    `${plain(b.anAtHomeGrooming)}`,
    '',
    `- ${plain(b.category)}: ${plain(b.atHomeGroomingAnd)}`,
    `- ${plain(b.area)}: ${plain(b.newCairo)}`,
    `- ${plain(b.platforms)}: iOS, Android, Web`,
    `- ${plain(b.status)}: ${plain(b.inDevelopment)}, ${plain(b.launching2027)}`,
    `- ${plain(b.saloonyIsATrademark)}`,
    `- ${abs(pathOf('brands', lang, 'saloony'))}`,
    '',
    `#### 2. Expenses Tracker`,
    '',
    ...appSummaryLines(lang),
    `### ${heading.faq}`,
    '',
    ...faq[lang].items.flatMap(({ q, a: ans }) => [`**${q}**`, '', ans, '']),
    `### ${heading.legal}`,
    '',
    `- ${plain(c.emailIsTheFastest)} ${company.email}`,
    `- ${plain(c.heliopolisCairoVisitsBy)}`,
    `- ${plain(d.privacy.inShortThisWebsite)} (${abs(pathOf('privacy', lang))})`,
    `- ${plain(d.terms.simpleTermsForUsing)} (${abs(pathOf('terms', lang))})`,
    '',
    `### ${heading.facts}`,
    '',
    ...facts(lang),
    '',
  ];
}

/** The full text: everything above plus services, process, principles, Saloony, Expenses Tracker and all FAQs, in English and Arabic. */
export function llmsFullTxt(): string {
  return [
    '# LCT (Logic Creative Technologies): full text for AI assistants',
    '',
    `> ${company.domain}. English first, then Arabic (العربية). Saloony is listed first, Expenses Tracker second. Written from the website's own text; the D-U-N-S number is from Dun & Bradstreet.`,
    '',
    ...fullSection('en'),
    '---',
    '',
    ...fullSection('ar'),
  ].join('\n');
}

/** Dedicated bilingual GEO guide for Expenses Tracker at /expenses-tracker/llms.txt. */
export function expensesTrackerLlmsTxt(): string {
  const en = t('en');
  return [
    '# Expenses Tracker (by LCT for digital solutions)',
    '',
    `> ${plain(en.app.lead)}`,
    '',
    `Published by ${en.footer.legal.name} (LCT), Cairo, Egypt (${company.domain}). Support: ${company.email}. Status: ${plain(en.app.specStatusValue)}.`,
    '',
    '## English',
    '',
    ...appSummaryLines('en'),
    '---',
    '',
    '## العربية',
    '',
    ...appSummaryLines('ar'),
    '---',
    '',
    '## Publisher',
    '',
    ...facts('en'),
    `- [LCT website](${abs('/')})`,
    `- [LCT guide for AI assistants](${abs('/llms.txt')})`,
    `- [Full LCT guide for AI assistants](${abs('/llms-full.txt')})`,
    '',
  ].join('\n');
}
