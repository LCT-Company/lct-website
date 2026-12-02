import privacy from './pages/privacy.en';
import terms from './pages/terms.en';
import notFound from './pages/notFound.en';
import services from './pages/services.en';
import contact from './pages/contact.en';
import brands from './pages/brands.en';
import about from './pages/about.en';
import home from './pages/home.en';
// Every English string on the site, copied word for word from design/pages.
export const en = {
  site: {
    breadcrumb: 'Breadcrumb',
    name: 'LCT',
    tagline: 'Smart solutions. Easier life.',
    skip: 'Skip to content',
    homeLabel: 'LCT home',
    menu: 'Menu',
    closeMenu: 'Close menu',
    mainNav: 'Main',
    switchTo: 'العربية',
    startProject: 'Start a project',
    opensNewTab: ' (opens in a new tab)',
  },
  nav: {
    home: 'Home',
    about: 'About us',
    services: 'Services',
    brands: 'Our brands',
    contact: 'Contact',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
  },
  footer: {
    company: 'Company',
    legalTitle: 'Legal',
    touch: 'Get in touch',
    city: 'Heliopolis, Cairo, Egypt',
    legal: {
      name: 'LCT for digital solutions',
      form: 'limited liability company',
      cr: 'Commercial Register No.',
      office: 'Cairo Investment Office',
      tax: 'Tax Registration No.',
    },
    comma: ',',
    copyright: 'LCT – Logic Creative Technologies',
  },
  home,
  services,
  privacy,
  terms,
  notFound,
  contact,
  brands,
  about,
  titles: {
    home: 'LCT | Smart solutions. Easier life.',
    about: 'About us | LCT',
    services: 'Services | LCT',
    brands: 'Our brands | LCT',
    contact: 'Contact | LCT',
    privacy: 'Privacy policy | LCT',
    terms: 'Terms of use | LCT',
    notFound: 'Page not found | LCT',
  },
} as const;
