import type en from './terms.en';

// نصوص صفحة terms، منقولة حرفيًا من design/pages/terms.html.
const ar: { [K in keyof typeof en]: string } = {
  home: "الرئيسية",
  termsOfUse: "شروط الاستخدام",
  simpleTermsForUsing: "شروط بسيطة لاستخدام موقع lct-eg.com. خدماتنا نفسها تُقدَّم بعقود مكتوبة منفصلة.",
  onThisPage: "في هذه الصفحة",
  aboutTheseTerms: "عن هذه الشروط",
  usingTheWebsite: "استخدام الموقع",
  intellectualProperty: "الملكية الفكرية",
  linksToOtherSites: "روابط لمواقع أخرى",
  limitsOfLiability: "حدود المسؤولية",
  governingLaw: "القانون الحاكم",
  draftNeedsReviewBy: "مسودة، تحتاج مراجعة المحامي. تُحذف هذه الملاحظة قبل النشر.",
  thisWebsiteIsOwned: "هذا الموقع مملوك لشركة ال سى تى للحلول الرقمية، شركة ذات مسؤولية محدودة، سجل تجاري رقم 314319، وتديره. باستخدامك للموقع فإنك توافق على هذه الشروط.",
  theWebsiteSContent: "محتوى الموقع للتعريف بالشركة فقط، ولا يُعد عرضًا ملزمًا. أي خدمة نقدمها تخضع لعقد مكتوب منفصل يحدد نطاقها وسعرها.",
  theLctNameAnd: "اسم LCT وشعارها، والعلامة التجارية Saloony، ومحتوى هذا الموقع، كلها مملوكة لشركة LCT. لا يجوز نسخها أو استخدامها دون إذن مكتوب.",
  theWebsiteMayLink: "قد يحتوي الموقع على روابط لمواقع أخرى، منها مواقع علاماتنا. لكل موقع شروطه وسياسة خصوصيته.",
  weWorkToKeep: "نحرص على دقة المعلومات في الموقع، لكنها تُقدَّم كما هي. لا تتحمل الشركة مسؤولية أي قرار يُتخذ بناءً عليها وحدها.",
  theseTermsAreGoverned: "تخضع هذه الشروط لقوانين جمهورية مصر العربية. للتواصل بشأنها: info@lct-eg.com.",
  lastUpdatedDecember2026: "آخر تحديث: ديسمبر <bdi>2026</bdi>",
};

export default ar;
