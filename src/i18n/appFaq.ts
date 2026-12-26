// Common questions about Expenses Tracker (AEO): shown on /expenses-tracker and /ar/expenses-tracker,
// fed word-for-word into FAQPage structured data (src/lib/seo.ts), /expenses-tracker/llms.txt,
// and /llms-full.txt (src/lib/llms.ts). Plain text only (no HTML or markdown links).
import { company } from '../data/company';
import { en } from './en';
import { ar } from './ar';
import type { Qa } from './faq';
import type { Lang } from './index';

export const appFaq: Record<Lang, { title: string; sub: string; items: Qa[] }> = {
  en: {
    title: 'Common questions.',
    sub: 'Clear answers about Expenses Tracker, your data and how the app works.',
    items: [
      {
        q: 'What is Expenses Tracker and who makes it?',
        a: `Expenses Tracker is a personal finance Android app developed and published by ${en.footer.legal.name} (LCT), based in Cairo, Egypt. It helps you log daily spending quickly and see how much you can spend until your next salary, with every record stored in a Google Sheet in your own Google Drive.`,
      },
      {
        q: 'Is Expenses Tracker available now, and on which platforms?',
        a: 'Expenses Tracker is currently under review on Google Play for Android, starting in Egypt. An iOS version is not available yet because iOS does not allow apps to read bank SMS messages.',
      },
      {
        q: 'Where is my data stored, and can LCT see my spending?',
        a: 'Your records live in a Google Sheet inside your own Google Drive, with a copy kept on your phone so the app opens fast and works offline. Expenses Tracker has no server of its own, so LCT never receives, stores, sells or views your spending data.',
      },
      {
        q: 'What Google account permission does the app need?',
        a: 'It requests Google’s narrow drive.file permission only. That covers only the expenses sheet the app creates or the existing sheet you explicitly pick from Google Drive—never the rest of your Drive. Its use of information from Google APIs follows the Google API Services User Data Policy, including the Limited Use requirements.',
      },
      {
        q: 'How does bank and wallet SMS reading work?',
        a: 'If you allow SMS permission, the app reads money messages from banks, wallets and companies on your phone as they arrive, even while the app is closed. It extracts the amount, merchant or person, date, transaction type and account, records the transaction, and sends a notification asking what it was for with smart category suggestions learned from your sheet.',
      },
      {
        q: 'Which banks and wallets in Egypt are supported?',
        a: 'Expenses Tracker includes built-in exact formats for Emirates NBD, National Bank of Egypt (BanK-AlAhly), Vodafone Cash and Valu. It also includes a general reader that recognises money messages from other banks, wallets and companies—asking you to confirm the first time before remembering the sender.',
      },
      {
        q: 'Does the app read personal messages, OTP codes or full card numbers?',
        a: 'No. Messages sent from personal phone numbers are ignored. The original SMS text, one-time codes (OTP), full card or account numbers and balances mentioned inside messages are never saved and never leave your phone. The app also works without SMS permission if you prefer manual logging.',
      },
      {
        q: 'How does the app calculate how much I can spend today?',
        a: 'It adds up the balances across your accounts, subtracts upcoming commitments due before your next salary—your credit card due amount, next Valu instalment and unpaid monthly bills—and divides what remains over the days until your salary. If commitments exceed your cash, it shows the exact shortfall instead of zero.',
      },
      {
        q: 'What can I track besides daily expenses?',
        a: 'You can track income, up to 15 category budgets with a spending pace ring, recurring monthly bills with reminders, debts and Valu instalments, loans owed to you, and assets including 24K and 21K gold (with an optional tap to fetch the world spot price from xaus.com), stocks and real estate. Analytics compare spending weekly (starting Saturday) and monthly.',
      },
      {
        q: 'Does Expenses Tracker work offline, and does it show ads or track me?',
        a: 'Yes, it works offline using a safe queue on your phone and a 5-second undo window. Each entry carries a unique App ID so syncing later never creates duplicate rows in your sheet. The app has no ads and no analytics or tracking tools.',
      },
      {
        q: 'Does the app support Arabic and English?',
        a: 'Yes. Expenses Tracker supports full Arabic (right to left) and English (left to right), including Arabic display names for built-in categories while keeping your Google Sheet structure clean and consistent.',
      },
      {
        q: 'How do I delete my data?',
        a: `Open Settings in the app and choose “Delete my data”. That deletes everything stored on your phone, stops bank SMS reading and revokes the app’s Google access. Your Google Sheet remains in your Drive because you own it, so you can keep or delete it there. You can also remove access at myaccount.google.com/connections. For help, email ${company.email}.`,
      },
    ],
  },
  ar: {
    title: 'أسئلة شائعة.',
    sub: 'إجابات واضحة عن تطبيق Expenses Tracker وبياناتك وطريقة عمل التطبيق.',
    items: [
      {
        q: 'ما هو تطبيق Expenses Tracker ومن يطوّره؟',
        a: `Expenses Tracker هو تطبيق لإدارة المصروفات الشخصية لهواتف Android، تطوّره وتنشره شركة ${ar.footer.legal.name} (LCT) في القاهرة، مصر. يساعدك على تسجيل مصروفاتك اليومية بسرعة ومعرفة كم يمكنك أن تنفق حتى راتبك القادم، مع حفظ كل سجل في ملف Google Sheet داخل حساب Google Drive الخاص بك.`,
      },
      {
        q: 'هل تطبيق Expenses Tracker متاح الآن، وعلى أي منصات يعمل؟',
        a: 'تطبيق Expenses Tracker قيد المراجعة حاليًا على Google Play لهواتف Android، ويبدأ إطلاقه في مصر. لا تتوفر نسخة iOS حاليًا لأن نظام iOS لا يسمح للتطبيقات بقراءة رسائل البنوك النصية (SMS).',
      },
      {
        q: 'أين تُحفظ بياناتي، وهل تستطيع LCT رؤية مصروفاتي؟',
        a: 'تُحفظ سجلاتك في ملف Google Sheet داخل حساب Google Drive الخاص بك، مع نسخة على هاتفك ليفتح التطبيق بسرعة ويعمل دون اتصال. ليس للتطبيق خادم خاص به، لذلك لا تتلقى LCT بيانات مصروفاتك ولا تخزّنها ولا تبيعها ولا تطّلع عليها.',
      },
      {
        q: 'ما إذن حساب Google الذي يطلبه التطبيق؟',
        a: 'يطلب التطبيق إذن Google المحدود drive.file فقط، الذي يغطي فقط الملفات التي ينشئها التطبيق أو الملف الذي تختاره بنفسك من Google Drive، ولا يشمل باقي ملفاتك. ويلتزم التطبيق في استخدام بيانات Google APIs بسياسة بيانات المستخدم لخدمات Google API، بما فيها متطلبات الاستخدام المحدود (Limited Use).',
      },
      {
        q: 'كيف تعمل قراءة رسائل البنوك والمحافظ النصية (SMS)؟',
        a: 'إذا سمحت بإذن الرسائل، يقرأ التطبيق رسائل الأموال الواردة من البنوك والمحافظ والشركات على هاتفك عند وصولها حتى والتطبيق مغلق. يستخرج المبلغ واسم المتجر أو الشخص والتاريخ ونوع العملية والحساب، ويسجّلها، ثم يرسل إشعارًا يسألك عن الغرض منها مع اقتراحات ذكية للتصنيف يتعلمها من ملفك.',
      },
      {
        q: 'ما البنوك والمحافظ المصرية المدعومة؟',
        a: 'يتضمن التطبيق صيغًا دقيقة مدمجة لـ Emirates NBD والبنك الأهلي المصري (BanK-AlAhly) وفودافون كاش (VF-Cash) وفاليو (Valu). كما يضم قارئًا عامًا يتعرّف على رسائل الأموال من أي بنك أو محفظة أو شركة أخرى، ويسألك للتأكيد في أول مرة قبل أن يحفظ المُرسِل.',
      },
      {
        q: 'هل يقرأ التطبيق الرسائل الشخصية أو رموز OTP أو أرقام البطاقات الكاملة؟',
        a: 'لا. يتجاهل التطبيق الرسائل الواردة من أرقام هواتف الأشخاص. ولا يُحفظ نص الرسالة الأصلي ولا رموز التحقق (OTP) ولا أرقام البطاقات أو الحسابات كاملة ولا الرصيد المذكور في الرسالة، ولا تغادر هاتفك أبدًا. كما يعمل التطبيق بدون إذن SMS لمن يفضّل التسجيل اليدوي.',
      },
      {
        q: 'كيف يحسب التطبيق المبلغ الذي يمكنك إنفاقه اليوم؟',
        a: 'يجمع الأرصدة في حساباتك، ويخصم الالتزامات المستحقة قبل راتبك القادم—مستحق بطاقة الائتمان، وقسط فاليو القادم، والفواتير الشهرية غير المدفوعة—ثم يوزّع المتبقي على الأيام المتبقية حتى الراتب. وإذا كانت الالتزامات أكبر من رصيدك، يعرض مقدار العجز بدقة بدلًا من إظهار صفر.',
      },
      {
        q: 'ماذا يمكنني أن أتابع غير المصروفات اليومية؟',
        a: 'يمكنك متابعة الدخل، والميزانيات لحتى 15 تصنيفًا مع حلقة وتيرة الإنفاق، والفواتير الشهرية المتكررة مع تذكيرات، والديون وأقساط فاليو، والمبالغ المستحقة لك عند الآخرين، والأصول بما فيها الذهب عيار 24 و21 (مع خيار جلب السعر العالمي عند الطلب من xaus.com) والأسهم والعقارات. وتقارن التحليلات الإنفاق أسبوعيًا (من السبت) وشهريًا.',
      },
      {
        q: 'هل يعمل التطبيق بدون إنترنت، وهل يعرض إعلانات أو يتتبعني؟',
        a: 'نعم، يعمل بدون إنترنت عبر قائمة حفظ آمنة على هاتفك مع نافذة تراجع مدتها 5 ثوانٍ. وتحمل كل عملية معرّفًا فريدًا (App ID) حتى لا تتكرر الصفوف عند المزامنة لاحقًا. ولا يحتوي التطبيق على إعلانات ولا على أدوات تحليل أو تتبع.',
      },
      {
        q: 'هل يدعم التطبيق اللغة العربية والإنجليزية؟',
        a: 'نعم. يدعم التطبيق اللغة العربية بالكامل (من اليمين إلى اليسار) والإنجليزية (من اليسار إلى اليمين)، مع عرض أسماء التصنيفات الأساسية بالعربية مع الحفاظ على بنية ملف Google Sheet منظّمة وثابتة.',
      },
      {
        q: 'كيف أحذف بياناتي؟',
        a: `افتح الإعدادات في التطبيق واختر «امسح بياناتي». يمسح ذلك كل البيانات المحفوظة على هاتفك، ويوقف قراءة رسائل البنك، ويلغي وصول التطبيق إلى حساب Google. ويبقى ملف Google Sheet في Google Drive الخاص بك لأنه ملكك ويمكنك حذفه متى شئت. كما يمكنك إزالة الوصول من myaccount.google.com/connections، وللمساعدة راسلنا على ${company.email}.`,
      },
    ],
  },
};
