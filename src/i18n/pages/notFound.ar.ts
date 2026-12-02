import type en from './notFound.en';

// نصوص صفحة 404 (غير موجودة في التصميم، حسب PLAN.md).
const ar: { [K in keyof typeof en]: string } = {
  home: "الرئيسية",
  pageNotFound: "الصفحة غير موجودة",
  lead: "الصفحة التي تبحث عنها غير موجودة، أو تغيّر عنوانها.",
  backHome: "العودة إلى الصفحة الرئيسية",
};

export default ar;
