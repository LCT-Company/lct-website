import { company } from '../data/company';
import { t, pathOf, type Lang, type PageKey } from '../i18n';
import { faq } from '../i18n/faq';
import { appFaq } from '../i18n/appFaq';

/** The meta description of each page: the page's own lead sentence from the design. */
export function descriptionOf(page: PageKey, lang: Lang): string {
  const d = t(lang);
  const leads: Record<PageKey, string> = {
    home: d.home.lctIsATechnology,
    about: d.about.lctLogicCreativeTechnologies,
    services: d.services.aiAgentsDigitalMarketing,
    brands: d.brands.eachBrandFacesIts,
    contact: d.contact.emailIsTheFastest,
    privacy: d.privacy.inShortThisWebsite,
    terms: d.terms.simpleTermsForUsing,
    app: d.app.lead,
    appPrivacy: d.appPrivacy.lead,
    '404': d.notFound.lead,
  };
  return leads[page];
}

/** Plain text from a site string: drops the design's <br> and any other tags. */
export const plain = (s: string) =>
  s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export const ORG_ID = `${company.domain}/#organization`;
export const SITE_ID = `${company.domain}/#website`;
export const SALOONY_ID = `${company.domain}/brands#saloony`;
export const ET_BRAND_ID = `${company.domain}/brands#expenses-tracker`;
export const APP_ID = `${company.domain}/expenses-tracker#app`;

/** The four practices, in the order of the Services page, with their anchors, leads and lists. */
export function servicesOf(lang: Lang) {
  const s = t(lang).services;
  const list = [
    {
      id: 'ai',
      name: s.aiAgentsAndAi,
      description: s.agentsThatWorkAround,
      items: [
        s.customerServiceAgentsOn,
        s.bookingAndAppointmentAgents,
        s.salesFollowUpAnd,
        s.internalAssistantsTrainedOn,
        s.workflowAutomationBetweenYour,
        s.reportsPreparedAutomatically,
      ],
    },
    {
      id: 'marketing',
      name: s.digitalMarketingAndCreative,
      description: s.wePlanTheCampaign,
      items: [
        s.marketingStrategyAndCampaign,
        s.paidAdsOnMeta,
        s.adCreativeVideoDesign,
        s.audienceTargetingAndRetargeting,
        s.testingCreativesAndOffers,
        s.clearWeeklyReporting,
      ],
    },
    {
      id: 'web',
      name: s.buildingWebsitesAndApps,
      description: s.weDesignAndBuild,
      items: [
        s.companyWebsites,
        s.landingPagesForCampaigns,
        s.iosAndAndroidApps,
        s.bookingAndOnlinePayments,
        s.arabicAndEnglishRight,
        s.hostingLaunchAndUpkeep,
      ],
    },
    { id: 'consulting', name: s.consultingAndTraining, description: s.digitalTransformationAdviceAnd, items: [] as string[] },
  ];
  return list.map((x) => ({ ...x, name: plain(x.name), description: plain(x.description), items: x.items.map(plain) }));
}

function appFeaturesOf(lang: Lang): string[] {
  const a = t(lang).app;
  return [
    plain(a.feat1Title),
    plain(a.feat2Title),
    plain(a.feat3Title),
    plain(a.feat4Title),
    plain(a.feat5Title),
    plain(a.feat6Title),
  ];
}

function appNode(lang: Lang) {
  const d = t(lang);
  const abs = (p: string) => new URL(p, company.domain).href;
  return {
    '@type': 'MobileApplication',
    '@id': APP_ID,
    name: d.app.name,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Android',
    inLanguage: ['ar', 'en'],
    countriesSupported: 'EG',
    description: plain(d.app.lead),
    url: abs(pathOf('app', lang)),
    image: abs(`/og-${lang}.png`),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    brand: { '@id': ET_BRAND_ID },
    featureList: appFeaturesOf(lang),
  };
}

/**
 * schema.org Organization (PLAN.md section 9). No telephone, by decision.
 * Every value is a fact already on the site or in src/data/company.ts.
 * Saloony is always listed first, Expenses Tracker second.
 */
export function organizationJsonLd() {
  const en = t('en');
  const ar = t('ar');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: en.site.name,
    alternateName: ['Logic Creative Technologies', ar.footer.legal.name],
    legalName: en.footer.legal.name,
    description: plain(en.home.lctIsATechnology),
    slogan: en.site.tagline,
    url: company.domain,
    logo: `${company.domain}/icon-512.png`,
    image: `${company.domain}/og-en.png`,
    email: company.email,
    foundingDate: company.foundingDate,
    foundingLocation: { '@type': 'Place', name: 'Cairo, Egypt' },
    address: { '@type': 'PostalAddress', ...company.address },
    areaServed: { '@type': 'Country', name: 'Egypt' },
    knowsLanguage: ['English', 'Arabic'],
    duns: company.duns,
    taxID: company.taxRegistration,
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'DUNS', value: company.duns },
      { '@type': 'PropertyValue', propertyID: 'Commercial Register, Cairo Investment Office', value: company.commercialRegister },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: company.email,
      availableLanguage: ['English', 'Arabic'],
    },
    knowsAbout: servicesOf('en').map((s) => s.name),
    brand: [
      { '@type': 'Brand', '@id': SALOONY_ID, name: 'Saloony', url: `${company.domain}/brands#saloony` },
      { '@type': 'Brand', '@id': ET_BRAND_ID, name: 'Expenses Tracker', url: `${company.domain}/expenses-tracker` },
    ],
  };
}

/** The label each inner page shows in its visible breadcrumb (Home, then this label). */
function crumbOf(page: PageKey, lang: Lang): string | null {
  const d = t(lang);
  const labels: Partial<Record<PageKey, string>> = {
    about: d.about.aboutUs,
    services: d.services.services,
    brands: d.brands.ourBrands,
    contact: d.contact.contact,
    privacy: d.privacy.privacyPolicy,
    terms: d.terms.termsOfUse,
    app: d.app.name,
    appPrivacy: d.appPrivacy.privacyPolicy,
  };
  return labels[page] ?? null;
}

/**
 * The schema.org graph for one page: the company, the website, this page, the breadcrumb the
 * page already shows, and page-specific entities (Services + FAQ on Services, ItemList on Brands,
 * MobileApplication + FAQ on Expenses Tracker).
 */
export function pageJsonLd(page: PageKey, lang: Lang, title: string) {
  const d = t(lang);
  const abs = (p: string) => new URL(p, company.domain).href;
  const url = abs(pathOf(page, lang));
  const { '@context': _context, ...org } = organizationJsonLd();
  const webPage: Record<string, unknown> = {
    '@type': page === 'about' ? 'AboutPage' : page === 'contact' ? 'ContactPage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description: plain(descriptionOf(page, lang)),
    inLanguage: lang,
    isPartOf: { '@id': SITE_ID },
    about: page === 'app' || page === 'appPrivacy' ? { '@id': APP_ID } : { '@id': ORG_ID },
    ...(page === 'app' ? { mainEntity: { '@id': APP_ID } } : {}),
    primaryImageOfPage: abs(`/og-${lang}.png`),
  };
  const crumb = crumbOf(page, lang);
  if (crumb) {
    // Expenses Tracker sits under Our brands; its policy sits under the app's page.
    const trail = [
      { name: d.nav.home, item: abs(pathOf('home', lang)) },
      ...(page === 'app' || page === 'appPrivacy' ? [{ name: d.nav.brands, item: abs(pathOf('brands', lang)) }] : []),
      ...(page === 'appPrivacy' ? [{ name: d.app.name, item: abs(pathOf('app', lang)) }] : []),
      { name: crumb, item: url },
    ];
    webPage.breadcrumb = {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(c.name), item: c.item })),
    };
  }
  const graph: Record<string, unknown>[] = [
    org,
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: `${company.domain}/`,
      name: d.site.name,
      inLanguage: ['en', 'ar'],
      publisher: { '@id': ORG_ID },
    },
    webPage,
  ];
  if (page === 'services') {
    // The common questions shown on the page (src/components/Faq.astro), word for word.
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url: `${url}#faq`,
      inLanguage: lang,
      isPartOf: { '@id': `${url}#webpage` },
      mainEntity: faq[lang].items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
    for (const s of servicesOf(lang)) {
      graph.push({
        '@type': 'Service',
        '@id': `${url}#${s.id}`,
        name: s.name,
        description: s.description,
        url: `${url}#${s.id}`,
        provider: { '@id': ORG_ID },
        ...(s.items.length
          ? {
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: s.name,
                itemListElement: s.items.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
              },
            }
          : {}),
      });
    }
  }
  if (page === 'brands') {
    // Saloony is always position 1, Expenses Tracker position 2.
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#brands`,
      name: plain(d.brands.ourBrands),
      isPartOf: { '@id': `${url}#webpage` },
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'Brand',
            '@id': SALOONY_ID,
            name: 'Saloony',
            url: abs(pathOf('brands', lang, 'saloony')),
            description: `${plain(d.brands.anAtHomeGrooming)} ${plain(d.brands.category)}: ${plain(d.brands.atHomeGroomingAnd)}. ${plain(d.brands.area)}: ${plain(d.brands.newCairo)}. ${plain(d.brands.platforms)}: iOS, Android, Web. ${plain(d.brands.status)}: ${plain(d.brands.inDevelopment)} (${plain(d.brands.launching2027)}).`,
            owner: { '@id': ORG_ID },
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: appNode(lang),
        },
      ],
    });
  }
  if (page === 'app') {
    graph.push(appNode(lang));
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url: `${url}#faq`,
      inLanguage: lang,
      isPartOf: { '@id': `${url}#webpage` },
      mainEntity: appFaq[lang].items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
