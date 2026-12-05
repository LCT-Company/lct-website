import type en from './contact.en';

// نصوص صفحة contact، منقولة حرفيًا من design/pages/contact.html.
const ar: { [K in keyof typeof en]: string } = {
  home: "الرئيسية",
  contact: "تواصل معنا",
  contactUs: "تواصل معنا.",
  emailIsTheFastest: "البريد الإلكتروني هو الطريق الأسرع للوصول إلينا. أخبرنا بما تحتاجه، وسنعود إليك لنتفق على الخطوة الأولى.",
  writeToUs: "راسلنا",
  tellUsAboutYour: "اكتب لنا عن عملك، وما تريد تحقيقه، والموعد الذي يناسبك.",
  sendAnEmail: "أرسل بريدًا",
  legalName: "الاسم القانوني",
  lctForDigitalSolutions: "ال سى تى للحلول الرقمية",
  address: "العنوان",
  n4ElObourBuildings: "4 عمارات العبور، مكتب B1، الدور السابع، شقة 5، صلاح سالم، مصر الجديدة، القاهرة، مصر",
  commercialRegisterNo: "السجل التجاري",
  taxRegistrationNo: "رقم التسجيل الضريبي",
  chooseWhatYourMessage: "اختر موضوع رسالتك.",
  aNewProject: "مشروع جديد",
  aiAgentsMarketingOr: "وكلاء ذكاء اصطناعي، تسويق، أو موقع وتطبيق.",
  writeToUs2: "اكتب لنا",
  aPartnershipOrNew: "شراكة أو علامة جديدة",
  aProductIdeaYou: "فكرة منتج تريد أن تبنيها معنا.",
  aGeneralQuestion: "سؤال عام",
  anythingElseYouWant: "أي شيء آخر تريد أن تعرفه عن LCT.",
  ourOffice: "مقرنا.",
  heliopolisCairoVisitsBy: "مصر الجديدة، القاهرة. الزيارات بموعد مسبق عبر البريد.",
  getDirections: "احصل على الاتجاهات",
  mapAlt: "خريطة توضح مقر LCT في صلاح سالم، مصر الجديدة",
  subjectProject: "مشروع جديد · New project",
  subjectPartnership: "شراكة · Partnership",
  subjectQuestion: "سؤال عام · Question",
};

export default ar;
