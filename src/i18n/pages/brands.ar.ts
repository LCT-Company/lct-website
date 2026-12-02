import type en from './brands.en';

// نصوص صفحة brands، منقولة حرفيًا من design/pages/brands.html.
const ar: { [K in keyof typeof en]: string } = {
  home: "الرئيسية",
  ourBrands: "علاماتنا",
  brandsWeBuildAnd: "علامات نبنيها<br>ونملكها.",
  eachBrandFacesIts: "كل علامة تقدّم نفسها لعملائها باسمها وهويتها الخاصة، وتملكها LCT قانونيًا وتديرها.",
  launching2027: "الإطلاق <bdi>2027</bdi>",
  ourFirstBrand: "أول علامة",
  anAtHomeGrooming: "منصة للعناية والتجميل في المنزل. يحجز العميل محترفًا موثوقًا يصل إلى بابه في الموعد الذي يناسبه، بخطوات قليلة.",
  category: "المجال",
  atHomeGroomingAnd: "العناية والتجميل في المنزل",
  area: "المنطقة",
  newCairo: "القاهرة الجديدة",
  platforms: "المنصات",
  status: "الحالة",
  inDevelopment: "قيد التطوير",
  saloonyIsATrademark: "Saloony علامة تجارية مملوكة لشركة LCT، التي تطوّر التطبيق وتديره.",
  whatComesNext: "القادم.",
  weAreWorkingOn: "نعمل على أفكار لعلامات جديدة في الخدمات والتجارة والذكاء الاصطناعي، ونرحب بالشركاء.",
  moreBrandsInDevelopment: "علامات جديدة قيد التطوير.",
  weWillAnnounceThem: "سنعلن عنها هنا عند إطلاقها.",
  haveAnIdeaLet: "لديك فكرة؟ لنبنها معًا.",
  ifYouHaveA: "إذا كانت لديك فكرة منتج أو خبرة في سوق معيّن، نستطيع أن نبني العلامة معك من الصفر.",
  partnerWithUs: "كن شريكًا معنا",
  saloonyAlt: "تطبيق صالوني على الموبايل",
};

export default ar;
