// Common questions about LCT (Services page, FAQPage structured data and llms.txt).
// Questions and the section title are new copy for answer engines (AEO). Every answer is built
// from sentences already on the site or from src/data/company.ts, so the facts stay in one place.
import { company } from '../data/company';
import { en } from './en';
import { ar } from './ar';
import type { Lang } from './index';

export interface Qa {
  q: string;
  a: string;
}

/** Drops the design's <br> and <bdi> tags: answers are plain text. */
const p = (s: string) => s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
/** The sentence after the first full stop, e.g. "Heliopolis, Cairo. Visits by appointment…" → "Visits by appointment…". */
const afterFirst = (s: string) => p(s).split('. ').slice(1).join('. ');

const legalEn =
  `${en.footer.legal.name} is a ${en.footer.legal.form}. ` +
  `${en.footer.legal.cr} ${company.commercialRegister}, ${en.footer.legal.office}. ` +
  `${en.footer.legal.tax} ${company.taxRegistration}.`;

const legalAr =
  `${ar.footer.legal.name} ${ar.footer.legal.form}. ` +
  `${ar.footer.legal.cr} ${company.commercialRegister}، ${ar.footer.legal.office}. ` +
  `${ar.footer.legal.tax} ${company.taxRegistration}.`;

export const faq: Record<Lang, { title: string; sub: string; items: Qa[] }> = {
  en: {
    title: 'Common questions.',
    sub: 'Short answers about LCT and how we work.',
    items: [
      { q: 'What does LCT do?', a: `${p(en.home.lctIsATechnology)} ${p(en.home.weWorkOnTwo)}` },
      { q: 'Which services does LCT offer?', a: p(en.services.aiAgentsDigitalMarketing) },
      { q: 'What can an AI agent do for my business?', a: p(en.services.agentsThatWorkAround) },
      { q: 'Which platforms do you run paid ads on?', a: `${p(en.services.paidAdsOnMeta)}. ${p(en.services.wePlanTheCampaign)}` },
      { q: 'Do you build mobile apps?', a: `Yes. ${p(en.services.weDesignAndBuild)}` },
      { q: 'Do you work in Arabic?', a: `Yes. ${p(en.about.weWriteAndDesign)}` },
      {
        q: 'How does a project with LCT run?',
        a: `${p(en.services.fourClearStagesAnd)} The stages are: understand, plan, build and launch, then measure and improve. ${p(en.services.aClearPlanScope)}`,
      },
      { q: 'Who owns the accounts, data and code?', a: p(en.about.yourAccountsYourData) },
      { q: 'How do I start a project with LCT?', a: `${p(en.contact.emailIsTheFastest)} Write to ${company.email}.` },
      { q: 'Where is LCT based?', a: `${p(en.contact.n4ElObourBuildings)}. ${afterFirst(en.contact.heliopolisCairoVisitsBy)}` },
      {
        q: 'What is Saloony?',
        a: `${p(en.brands.anAtHomeGrooming)} ${p(en.brands.saloonyIsATrademark)} It is launching in 2027, starting in New Cairo.`,
      },
      {
        q: 'What is Expenses Tracker?',
        a: `${p(en.app.lead)} ${p(en.app.ownerLine)} It is built for Android in Arabic and English and is currently under review on Google Play, starting in Egypt.`,
      },
      {
        q: 'Which digital brands and products does LCT own?',
        a: `${p(en.home.lctBuildsAndOwns)} First is Saloony (an at-home grooming and beauty platform, launching in 2027 in New Cairo on iOS, Android and Web). Second is Expenses Tracker (a personal finance Android app that stores spending in your own Google Sheet, currently under review on Google Play in Egypt).`,
      },
      { q: 'Is LCT a registered company?', a: `Yes. ${legalEn}` },
    ],
  },
  ar: {
    title: 'أسئلة شائعة.',
    sub: 'إجابات قصيرة عن LCT وطريقة عملنا.',
    items: [
      { q: 'ماذا تقدم LCT؟', a: `${p(ar.home.lctIsATechnology)} ${p(ar.home.weWorkOnTwo)}` },
      { q: 'ما الخدمات التي تقدمها LCT؟', a: p(ar.services.aiAgentsDigitalMarketing) },
      { q: 'ماذا يمكن أن يقدّم وكيل الذكاء الاصطناعي لعملي؟', a: p(ar.services.agentsThatWorkAround) },
      { q: 'على أي منصات تديرون الإعلانات الممولة؟', a: `${p(ar.services.paidAdsOnMeta)}. ${p(ar.services.wePlanTheCampaign)}` },
      { q: 'هل تبنون تطبيقات للهواتف؟', a: `نعم. ${p(ar.services.weDesignAndBuild)}` },
      { q: 'هل تعملون باللغة العربية؟', a: `نعم. ${p(ar.about.weWriteAndDesign)}` },
      {
        q: 'كيف يسير المشروع مع LCT؟',
        a: `${p(ar.services.fourClearStagesAnd)} المراحل هي: نفهم، ثم نخطط، ثم ننفذ، ثم نقيس ونطوّر. ${p(ar.services.aClearPlanScope)}`,
      },
      { q: 'لمن تعود ملكية الحسابات والبيانات والكود؟', a: p(ar.about.yourAccountsYourData) },
      { q: 'كيف أبدأ مشروعًا مع LCT؟', a: `${p(ar.contact.emailIsTheFastest)} راسلنا على ${company.email}.` },
      { q: 'أين يقع مقر LCT؟', a: `${p(ar.contact.n4ElObourBuildings)}. ${afterFirst(ar.contact.heliopolisCairoVisitsBy)}` },
      {
        q: 'ما هي Saloony؟',
        a: `${p(ar.brands.anAtHomeGrooming)} ${p(ar.brands.saloonyIsATrademark)} ويبدأ إطلاقها عام 2027 في القاهرة الجديدة.`,
      },
      {
        q: 'ما هو تطبيق Expenses Tracker؟',
        a: `${p(ar.app.lead)} ${p(ar.app.ownerLine)} يعمل على هواتف Android بالعربية والإنجليزية، وهو قيد المراجعة حاليًا على Google Play ويبدأ في مصر.`,
      },
      {
        q: 'ما العلامات والمنتجات الرقمية التي تملكها LCT؟',
        a: `${p(ar.home.lctBuildsAndOwns)} أولها Saloony (منصة للعناية والتجميل في المنزل، تنطلق عام 2027 في القاهرة الجديدة على iOS وAndroid والويب). وثانيها Expenses Tracker (تطبيق مصروفات شخصية لهواتف Android يحفظ بياناتك في ملف Google Sheet الخاص بك، وهو قيد المراجعة حاليًا على Google Play في مصر).`,
      },
      { q: 'هل LCT شركة مسجلة؟', a: `نعم. ${legalAr}` },
    ],
  },
};
