import type { Locale } from './routes';
import { P } from '../lib/engine/params';
import { displayDate } from '../lib/format';
const ar = {
  updatedOn: 'رُوجعت الأسعار في', editorialPolicy: 'كيف نكتب', contactLabel: 'التواصل', reviewedBy: 'أعدّ التقدير',
  skipToContent: 'إلى المحتوى', mainNav: 'القائمة الرئيسية', breadcrumbLabel: 'المسار', breadcrumbHome: 'الرئيسية', menuOpen: 'فتح القائمة',
  faqTitle: 'أسئلة يطرحها من تعطلت سيارته', relatedCalculators: 'صفحات قريبة', sourcesTitle: 'المصادر التي بُنيت عليها الصفحة', writtenBy: 'إعداد',
  asOf: `الأسعار كما رصدناها في ${displayDate(P.retrieved_at, 'ar-SA')}`, lastUpdated: 'آخر مراجعة', footerValidated: 'كل تقدير مختبر على أسعار معلنة ومنشورة بتواريخها', footerBrowser: 'الحساب في متصفحك · بلا تسجيل · بلا رقم جوال · مجاناً',
  footerPopular: 'سعر السطحة في المدن الكبرى',
  footerDisclaimer: 'سعر السطحة موقع تنشره رديف بارتنرز، فريق تحرير صغير لا يبيع خدمة ولا يأخذ عمولة، وليس شركة سطحات ولا تطبيق طلب ولا جهة حكومية، ولا يتحدث باسم الهيئة العامة للنقل. لا توجد تسعيرة رسمية للسطحة في السعودية: كل الأسعار هنا تقديرية مبنية على إعلانات وتقارير منشورة، والسعر الملزم هو ما تتفق عليه مع السائق قبل التحرك.',
  notFound: 'لا توجد صفحة على هذا العنوان. حاسبة سعر السطحة وأسعار المدن على بعد نقرة.',
  readMore: 'اقرأ الفقرة كاملة', disclaimer: 'تقدير مبني على أسعار معلنة ومنشورة مؤرخة، وليس عرض سعر.',
};
const en: typeof ar = {
  updatedOn: 'Prices reviewed on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Estimate prepared by',
  skipToContent: 'Skip to content', mainNav: 'Main menu', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Questions drivers ask when the car breaks down', relatedCalculators: 'Related pages', sourcesTitle: 'Sources this page is built on', writtenBy: 'Prepared by',
  asOf: `Prices as we collected them on ${displayDate(P.retrieved_at, 'en-SA')}`, lastUpdated: 'last reviewed', footerValidated: 'Every estimate is tested against dated advertised and reported prices', footerBrowser: 'The calculation runs in your browser · no sign-up · no mobile number · free',
  footerPopular: 'Tow-truck prices in the main cities',
  footerDisclaimer: 'Satha Price is an independent site published by Radif Partners, a small editorial team that sells no service and takes no commission. It is not a towing company, a booking app or a government body, and it does not speak for the Transport General Authority. Saudi Arabia has no official tow-truck tariff: every price here is an estimate built on published ads and reports, and the binding price is the one you agree with the driver before the truck moves.',
  notFound: 'There is no page at this address. The tow-truck price calculator and city prices are one click away.',
  readMore: 'Read the full paragraph', disclaimer: 'An indicative estimate built on dated advertised and reported prices; not an official tariff, and it does not replace a quote from the driver.',
};
export function t(lang: Locale) { return lang === 'en' ? en : ar; }
