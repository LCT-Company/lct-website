import { company } from '../data/company';
import { t, type Lang, type PageKey } from '../i18n';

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
    '404': d.notFound.lead,
  };
  return leads[page];
}

/** schema.org Organization for the home pages (PLAN.md section 9). No telephone, by decision. */
export function organizationJsonLd() {
  const en = t('en');
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: en.site.name,
    alternateName: 'Logic Creative Technologies',
    legalName: en.footer.legal.name,
    url: company.domain,
    logo: `${company.domain}/icon-512.png`,
    email: company.email,
    foundingDate: company.foundingDate,
    address: { '@type': 'PostalAddress', ...company.address },
  };
}
