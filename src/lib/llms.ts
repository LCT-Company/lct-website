// /llms.txt and /llms-full.txt (https://llmstxt.org): a plain-text map of the site for AI
// assistants and answer engines (GEO). Built at build time from the same strings as the pages,
// so it never says anything the site does not.
import { company } from '../data/company';
import { t, pathOf, type Lang, type PageKey } from '../i18n';
import { faq } from '../i18n/faq';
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

/** The short map: who LCT is, key facts, and every page in both languages. */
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
    `- [Full text for AI assistants](${abs('/llms-full.txt')}): services, how we work, common questions and company facts, in English and Arabic`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  ].join('\n');
}

function fullSection(lang: Lang): string[] {
  const d = t(lang);
  const s = d.services;
  const a = d.about;
  const b = d.brands;
  const heading = lang === 'en'
    ? { services: 'Services', how: 'How a project runs', principles: 'How we work', brands: 'Our brands', faq: 'Common questions', facts: 'Company facts' }
    : { services: 'الخدمات', how: 'كيف يسير المشروع', principles: 'طريقة عملنا', brands: 'علاماتنا', faq: 'أسئلة شائعة', facts: 'بيانات الشركة' };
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
    `- Saloony: ${plain(b.anAtHomeGrooming)} ${plain(b.category)}: ${plain(b.atHomeGroomingAnd)}. ${plain(b.area)}: ${plain(b.newCairo)}. ${plain(b.status)}: ${plain(b.inDevelopment)}, ${plain(b.launching2027)}.`,
    `- ${plain(b.saloonyIsATrademark)}`,
    '',
    `### ${heading.faq}`,
    '',
    ...faq[lang].items.flatMap(({ q, a: ans }) => [`**${q}**`, '', ans, '']),
    `### ${heading.facts}`,
    '',
    ...facts(lang),
    '',
  ];
}

/** The full text: everything above plus the services, process, principles, brands and FAQ, in English and Arabic. */
export function llmsFullTxt(): string {
  return [
    '# LCT (Logic Creative Technologies): full text for AI assistants',
    '',
    `> ${company.domain}. English first, then Arabic (العربية). Written from the website's own text; the D-U-N-S number is from Dun & Bradstreet.`,
    '',
    ...fullSection('en'),
    '---',
    '',
    ...fullSection('ar'),
  ].join('\n');
}
