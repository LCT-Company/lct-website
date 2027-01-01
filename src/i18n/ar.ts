import privacy from './pages/privacy.ar';
import terms from './pages/terms.ar';
import notFound from './pages/notFound.ar';
import services from './pages/services.ar';
import contact from './pages/contact.ar';
import brands from './pages/brands.ar';
import about from './pages/about.ar';
import home from './pages/home.ar';
import app from './pages/app.ar';
import appPrivacy from './pages/appPrivacy.ar';
import type { Dict } from './index';

// كل نصوص الموقع بالعربية، منقولة حرفيًا من design/pages.
export const ar: Dict = {
  site: {
    breadcrumb: 'مسار التنقل',
    name: 'LCT',
    tagline: 'حلول ذكية، لحياة أسهل.',
    skip: 'تخطَّ إلى المحتوى',
    homeLabel: 'الصفحة الرئيسية لـ LCT',
    menu: 'القائمة',
    closeMenu: 'إغلاق القائمة',
    mainNav: 'التنقل الرئيسي',
    switchTo: 'English',
    startProject: 'ابدأ مشروعك',
    opensNewTab: ' (يفتح في علامة تبويب جديدة)',
  },
  nav: {
    home: 'الرئيسية',
    about: 'من نحن',
    services: 'خدماتنا',
    brands: 'علاماتنا',
    contact: 'تواصل معنا',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
  },
  footer: {
    company: 'الشركة',
    products: 'المنتجات',
    legalTitle: 'قانوني',
    appPrivacy: 'خصوصية Expenses Tracker',
    touch: 'تواصل',
    city: 'مصر الجديدة، القاهرة، مصر',
    legal: {
      name: 'ال سى تى للحلول الرقمية',
      form: 'شركة ذات مسؤولية محدودة',
      cr: 'سجل تجاري رقم',
      office: 'مكتب سجل استثمار القاهرة',
      tax: 'رقم التسجيل الضريبي',
    },
    comma: '،',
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
    home: 'LCT | وكلاء الذكاء الاصطناعي والمواقع والتطبيقات والتسويق الرقمي في القاهرة',
    about: 'من نحن: شركة تقنية من القاهرة | LCT',
    services: 'خدماتنا: وكلاء الذكاء الاصطناعي والتسويق والمواقع والتطبيقات | LCT',
    brands: 'علاماتنا: Saloony وExpenses Tracker | LCT',
    contact: 'تواصل معنا: البريد ومكتبنا في مصر الجديدة، القاهرة | LCT',
    privacy: 'سياسة الخصوصية | LCT',
    terms: 'شروط الاستخدام | LCT',
    app: 'Expenses Tracker: تطبيق المصروفات الشخصية ورسائل البنوك لهواتف Android | LCT',
    appPrivacy: 'سياسة خصوصية تطبيق Expenses Tracker | LCT',
    notFound: 'الصفحة غير موجودة | LCT',
  },
};
