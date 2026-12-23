import privacy from './pages/privacy.en';
import terms from './pages/terms.en';
import notFound from './pages/notFound.en';
import services from './pages/services.en';
import contact from './pages/contact.en';
import brands from './pages/brands.en';
import about from './pages/about.en';
import home from './pages/home.en';
import app from './pages/app.en';
import appPrivacy from './pages/appPrivacy.en';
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
  app,
  appPrivacy,
  titles: {
    home: 'LCT | AI agents, websites, apps and digital marketing in Cairo',
    about: 'About us: a technology company from Cairo | LCT',
    services: 'Services: AI agents, marketing, websites and apps | LCT',
    brands: 'Our brands: Saloony, at-home grooming and beauty | LCT',
    contact: 'Contact us: email and office in Heliopolis, Cairo | LCT',
    privacy: 'Privacy policy | LCT',
    terms: 'Terms of use | LCT',
    app: 'Expenses Tracker: an expenses app for Android | LCT',
    appPrivacy: 'Expenses Tracker privacy policy | LCT',
    notFound: 'Page not found | LCT',
  },
} as const;
