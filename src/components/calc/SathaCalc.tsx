/**
 * Estimateur du prix d'une سطحة : en ville (distance saisie) ou entre deux villes (distance du jeu de données,
 * modifiable). Résultat en une ligne « السعر المعقول : نحو X (عادةً بين A و B) », détail replié, puis « قبل أن تتصل ».
 * Aucune donnée ne quitte le navigateur ; seule la dernière ville choisie est gardée (localStorage) quand la page
 * ne fixe pas la ville. Hydratation (RECETTE §17.4) : premier rendu = valeurs par défaut, l'URL et le stockage
 * ne sont lus qu'après montage.
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Shell, Head } from './kit';
import { estimate, roadKm, isNight } from '../../lib/engine/satha';
import { P, CITY_IDS, type CityId, type Truck, type Vehicle } from '../../lib/engine/params';
import { formatNumber } from '../../lib/format';
import { LAST_UPDATED } from '../../data/site-config';
import { readParams, num, str, updateURL } from '../../lib/url-state';

type Mode = 'city' | 'route';
interface Props { mode?: Mode; city?: CityId; from?: CityId; to?: CityId; truck?: Truck; km?: number; methodHref: string; idPrefix?: string; lang?: 'ar' | 'en'; story?: boolean }

const T = {
  ar: {
    mode: 'نوع المشوار', city: 'داخل نفس المدينة', route: 'إلى مدينة أخرى أو من الطريق السريع', where: 'المدينة', pick: 'اختر', from: 'أقرب مدينة إلى مكان سيارتك', to: 'إلى أين تُنقل السيارة؟', toHelp: 'ورشة أو بيت', moreOpts: 'خيارات أخرى (اختياري): نوع السيارة، الرمل ▾', posHelp: 'الكيلومترات المتبقية إلى وجهتك. إن لم تختر نحسب المشوار كاملاً.', left: (k: string) => `باقي ${k} كم`, nearC: (c: string) => `قرب ${c}`, mid: 'في منتصف الطريق', roadNego: 'على الطريق السريع قد يقلّ السائقون؛ فاوض قبل أن ترفض.', truckIn: { flatbed: '', hydraulic: ' بسطحة تنزل للأرض', covered: ' بسطحة مغطاة' }, needPair: 'اختر المدينتين ليظهر السعر.', exPair: (k: string, m: string) => `مثال: من جدة إلى مكة (${k} كم) نحو ${m} ريال.`, kmLink: 'تعرف الكيلومترات بالضبط؟ اكتبها هنا', kmEdit: 'عدّل الكيلومترات', whereQ: 'أين تعطلت سيارتك؟', onRoadW: 'على الطريق', jm: (lo: string, hi: string, d: string) => `في القصة قبل سائق 150 ريالاً بعد الاتفاق. السعر المعقول عادةً من ${lo} إلى ${hi} ريالاً؛ إن وجدت أقل من ${lo} ريالاً فهو سعر ممتاز. (قصة من 2024، والأسعار راجعناها في ${d})`, awayNote: 'افتحه وأنت عند السيارة، أو أرسل الرابط لمن هو عندها.', waHelp: 'لتريه للسائق أو لصاحب السيارة.', mapsNoteDesk: 'يفتح الخرائط. لا نعرف موقعك ولا نرسله لأحد.', mapTip: 'افتح الخريطة واكتب "سطحة" لترى أرقام السائقين القريبين.', timeAuto: 'اخترناه حسب الساعة الآن. غيّره إن كان المشوار ليلاً.', live: [(w: string) => `السعر المعقول ${w}: نحو `, (c: string) => ` ريال (${c})`] as const, inTownW: 'داخل المدينة', inW: (c: string) => `في ${c}`, formHint: 'غيّر الاختيارات ليتغيّر السعر.', kmPh: 'تُحسب بعد اختيار المدينتين', highway: 'على الطريق السريع؟ اسأل في أقرب محطة وقود أو استراحة، أو اتصل بتأمينك أولاً.', dist: 'المسافة',
    near: 'طول المشوار', nearOpts: [['قصير', 'أقل من 10 كم', 5, 'أقل من 10 كم'], ['متوسط', '10 إلى 25 كم', 15, '10 إلى 25 كم'], ['طويل', '25 إلى 40 كم', 30, '25 إلى 40 كم']] as Array<[string, string, number, string]>, nearHelp: 'من مكان سيارتك إلى الورشة أو البيت', nearHint: 'قصير: داخل الحي أو حي قريب · متوسط: إلى طرف المدينة · طويل: من طرف المدينة إلى الطرف الآخر. لا تعرف المسافة؟ اترك "متوسط"، الفرق صغير.', inTown: 'داخل المدينة', insure: 'عندك تأمين شامل؟ اتصل بالتأمين أولاً: قد يكون النقل مجاناً.', hydHelp: (x: string) => `داخل المدينة تزيد نحو ${x} ريالاً، وفي المشاوير الطويلة أكثر قليلاً.`, source: 'المصدر', onRoad: (k: string) => `على الطريق، نحو ${k} كم`,
    distHelpCity: 'من مكان السيارة إلى الوجهة', exact: 'تعرف الكيلومترات؟ اكتبها هنا', truckHelp: 'عادية تكفي أغلب السيارات. هيدروليك للسيارات المنخفضة أو المصدومة من الأمام.',
    truck: 'نوع السطحة', vehicle: 'السيارة', time: 'متى؟', day: 'نهاراً (6 صباحاً – 10 مساءً)', night: 'ليلاً (10 مساءً – 6 صباحاً)',
    rec: 'هل السيارة غارزة في رمل أو حفرة؟', recNo: 'لا، على الطريق أو في موقف', recYes: 'نعم، تحتاج سحباً قبل التحميل',
    trucks: { flatbed: 'سطحة عادية', hydraulic: 'سطحة تنزل للأرض (هيدروليك)', covered: 'سطحة مغطاة (صندوق مغلق للسيارات الفاخرة)' },
    truckShort: { flatbed: 'سطحة عادية', hydraulic: 'سطحة تنزل للأرض (هيدروليك)', covered: 'سطحة مغطاة' },
    vehShort: { sedan: 'سيارة صغيرة', suv: 'جيب أو ونيت', large: 'سيارة كبيرة' },
    vehicles: { sedan: 'سيارة صغيرة أو عادية (مثل كامري أو أكسنت)', suv: 'جيب أو ونيت (بيك أب)', large: 'فان أو سيارة كبيرة حتى 3.5 طن' },
    head: 'السعر المعقول', inCity: (c: string) => `السعر المعقول في ${c}`, inTownHead: 'السعر المعقول داخل المدينة', route2: (a: string, b: string) => `من ${a} إلى ${b}`, sameCity: 'السعر يتبع المسافة أكثر من المدينة. صفحة مدينتك تعطيك المسافات الشائعة منها.', short10: 'المشوار القصير والمتوسط سعرهما متقارب، لأن أغلب السعر أجرة المجيء والتحميل.', ctx: (v: string, d: string, t: string, tr: string) => `ل${v}، ${d}، ${t}${tr ? `، ${tr}` : ''}. غيّر الاختيارات لتتغيّر النتيجة.`, dCity: (b: string, s: string) => `مشوار ${b} (${s})`, dKm: (k: string) => `مسافة ${k} كم`, step1: '١. اتصل بتأمينك أو الوكالة إن كان تأمينك شاملاً (وليس ضد الغير فقط) أو سيارتك في الضمان (قد ينقلونها مجاناً).', step2: '٢. إن لم يغطّوك:', step3: (m: string) => `اسأل السائق: "كم السعر كامل مع التحميل؟" إذا قال أكثر من ${m} ريال فاطلب سائقاً آخر.`, how2: 'من أين جاءت هذه الأرقام؟', realAd: (c: string, m: string, k: string, inside: boolean) => `للمقارنة: إعلان منشور في ${c} يطلب ${m} ريال لمشوار نحو ${k} كم داخل المدينة، ${inside ? 'وهو داخل النطاق المعقول' : 'وهو خارج النطاق الذي نقدّره'}.`, basedOn: (d: string) => `مبني على إعلانات حقيقية وتقرير صحيفة الوطن، آخر مراجعة ${d}.`, more: 'أين تجد سطحة الآن', tips3: ['اتفق على السعر كاملاً قبل أن تتحرك السطحة.', 'صوّر السيارة قبل التحميل.', 'لا تدفع قبل التحميل.'], story: 'على طريق جدة مكة طلب سائق 800 ريال، وقبل آخر 150 بعد التفاوض (صحيفة الوطن، مايو 2024).', storyLink: 'القصة كاملة', maps: 'ابحث عن سطحة على الخريطة', mapsNote: 'يفتح خرائط جوالك. لا نعرف موقعك ولا نرسله لأحد.', beforeShort: 'قبل أن تتصل: اتفق على السعر كاملاً شاملاً الوصول والتحميل، واسأل عن نوع السطحة، ولا تدفع قبل التحميل.', truckHelps: { flatbed: 'لا تعرف؟ اترك "عادية". إن كانت سيارتك منخفضة أو مصدومة من الأمام اختر "سطحة تنزل للأرض".', hydraulic: 'للسيارات المنخفضة أو المصدومة من الأمام. في المشاوير القصيرة كثير من أصحاب الهيدروليك يطلبون سعر العادية.', covered: 'للسيارات الفاخرة أو الجديدة، تنقلها مغلقة. أغلى بكثير من العادية.' }, bands: ['قصير', 'متوسط', 'طويل'], urgent: 'عالق الآن؟ اتصل أولاً بشركة تأمين سيارتك أو بوكالة سيارتك: قد ينقلونها مجاناً.', about: (m: string) => `نحو ${m} ريال`, usually: (a: string, b: string) => `عادةً من ${a} إلى ${b} ريال`,
    details: 'تفاصيل الحساب', rowsDist: 'المسافة المعتمدة', rowsBase: 'قبل نوع السطحة والسيارة والوقت', rowsF: 'معامل السطحة والسيارة والوقت', rowsRec: 'إخراج سيارة غارزة في رمل أو حفرة',
    fromTo: (a: string, b: string) => `من ${a} إلى ${b} ريال`, km: 'كم',
    before: 'قبل أن تتصل', tips: ['اتفق على السعر كاملاً: الوصول والتحميل والإنزال والانتظار.', 'اسأل عن نوع السطحة: عادية أم هيدروليك.', 'لا تدفع قبل أن تُحمَّل سيارتك.'],
    wa: 'أرسل السعر على واتساب', find: 'كيف تجد سطحة؟', findTips: ['اسأل أقرب ورشة: كثير منها يعرف سائق سطحة قريباً.'], findAds: 'مواقع الإعلانات المبوبة، مثل', findAdsSites: ['موقع السوق المفتوح', 'موقع مستعمل'], waText: (d: string, m: string, a: string, b: string) => `السلام عليكم، أحتاج سطحة: ${d}. السعر المعقول نحو ${m} ريال (عادةً بين ${a} و${b}). كم سعرك شاملاً الوصول والتحميل؟`,
    note: 'لا توجد تسعيرة رسمية للسطحة في السعودية.', privacy: 'لا نطلب اسمك ولا رقمك ولا موقعك.', how: 'كيف حسبنا',
    day1: 'نهاراً', night1: 'ليلاً', in: 'في',
  },
  en: {
    mode: 'Type of trip', city: 'Within the same city', route: 'To another city or from the highway', where: 'City', pick: 'Choose', from: 'Nearest city to your car', to: 'Where is the car going?', toHelp: 'Workshop or home', moreOpts: 'More options (optional): vehicle, sand ▾', posHelp: 'Kilometres still to go. If you do not choose, we price the whole trip.', left: (k: string) => `${k} km to go`, nearC: (c: string) => `Near ${c}`, mid: 'Halfway', roadNego: 'On the highway there may be fewer drivers; negotiate before you refuse.', truckIn: { flatbed: '', hydraulic: ' with a hydraulic flatbed', covered: ' with a covered flatbed' }, needPair: 'Choose both cities to see the price.', exPair: (k: string, m: string) => `Example: Jeddah to Makkah (${k} km) about SAR ${m}.`, kmLink: 'Know the exact kilometres? Type them here', kmEdit: 'Change the kilometres', whereQ: 'Where did your car break down?', onRoadW: 'on the road', jm: (lo: string, hi: string, d: string) => `In the story a driver accepted SAR 150 after agreeing. The fair price is usually SAR ${lo} to ${hi}; under SAR ${lo} is an excellent price. (A 2024 story; prices reviewed in ${d})`, awayNote: 'Open it when you are at the car, or send the link to whoever is there.', waHelp: 'To show the driver or the car owner.', mapsNoteDesk: 'Opens the maps. We do not know your location and send it to no one.', mapTip: 'Open the map and type "satha" to see nearby drivers\' numbers.', timeAuto: 'Set from the clock now. Change it if the trip is at night.', live: [(w: string) => `Fair price ${w}: about SAR `, (c: string) => ` (${c})`] as const, inTownW: 'in town', inW: (c: string) => `in ${c}`, formHint: 'Change the choices to update the price.', kmPh: 'Filled in once both cities are chosen', highway: 'On the highway? Ask at the nearest petrol station or rest stop, or call your insurer first.', dist: 'Distance',
    near: 'Length of the trip', nearOpts: [['Short', 'under 10 km', 5, 'under 10 km'], ['Medium', '10 to 25 km', 15, '10 to 25 km'], ['Long', '25 to 40 km', 30, '25 to 40 km']] as Array<[string, string, number, string]>, nearHelp: 'From where your car is to the workshop or home', nearHint: 'Short: within your district or the next one · Medium: to the edge of town · Long: from one side of town to the other. Not sure? Leave "medium", the difference is small.', inTown: 'in town', insure: 'Comprehensive insurance? Call the insurer first: the tow may be free.', hydHelp: (x: string) => `In town it adds about SAR ${x}; on long trips a little more.`, source: 'source', onRoad: (k: string) => `On the road, about ${k} km`,
    distHelpCity: 'From the car to the destination', exact: 'Know the kilometres? Type them here', truckHelp: 'Standard suits most cars. Hydraulic for low cars or cars damaged at the front.',
    truck: 'Type of tow truck', vehicle: 'Vehicle', time: 'When?', day: 'Daytime (6 am – 10 pm)', night: 'Night (10 pm – 6 am)',
    rec: 'Is the car sunk in sand or a ditch?', recNo: 'No, on the road or in a car park', recYes: 'Yes, it must be pulled out before loading',
    trucks: { flatbed: 'Standard flatbed (satha)', hydraulic: 'Hydraulic (lowers to the ground)', covered: 'Covered flatbed (closed box for luxury cars)' },
    truckShort: { flatbed: 'standard flatbed', hydraulic: 'hydraulic flatbed', covered: 'covered flatbed' },
    vehShort: { sedan: 'small car', suv: 'SUV or pickup', large: 'large vehicle' },
    vehicles: { sedan: 'Small or ordinary car (e.g. Camry or Accent)', suv: 'SUV or pickup', large: 'Van or large vehicle up to 3.5 t' },
    head: 'Fair price', inCity: (c: string) => `Fair price in ${c}`, inTownHead: 'Fair price in town', route2: (a: string, b: string) => `${a} to ${b}`, sameCity: 'The price follows the distance more than the city. Your city page gives the usual distances from it.', short10: 'Short and medium trips cost about the same, because most of the price pays for coming out and loading.', ctx: (v: string, d: string, t: string, tr: string) => `For a ${v}, ${d}, ${t}${tr ? `, ${tr}` : ''}. Change the choices to update the result.`, dCity: (b: string, s: string) => `${b.toLowerCase()} trip (${s})`, dKm: (k: string) => `${k} km`, step1: '1. Call your insurer or the dealer if your cover is comprehensive (not third-party only) or the car is under warranty (they may move it for free).', step2: '2. If they do not cover you:', step3: (m: string) => `Ask the driver: "What is the full price with loading?" If he says more than SAR ${m}, call another driver.`, how2: 'Where do these figures come from?', realAd: (c: string, m: string, k: string, inside: boolean) => `For comparison: a published ad in ${c} asks SAR ${m} for a trip of about ${k} km in town, ${inside ? 'which is inside the fair range' : 'which is outside our estimated range'}.`, basedOn: (d: string) => `Based on real ads and an Al Watan newspaper report, last reviewed ${d}.`, more: 'Where to find a tow truck now', tips3: ['Agree the full price before the truck moves.', 'Photograph the car before loading.', 'Do not pay before loading.'], story: 'On the Jeddah–Makkah road one driver asked SAR 800; another accepted 150 after haggling (Al Watan, May 2024).', storyLink: 'The full story', maps: 'Find a tow truck on the map', mapsNote: 'Only opens your phone maps. We do not know your location and send it to no one.', beforeShort: 'Before you call: agree the full price including driving out and loading, ask which truck it is, and do not pay before loading.', truckHelps: { flatbed: 'Not sure? Leave "standard". If your car is low or damaged at the front, choose "hydraulic".', hydraulic: 'For low cars or cars damaged at the front. On short trips many hydraulic owners ask the standard price.', covered: 'For luxury or new cars, carried enclosed. Much dearer than standard.' }, bands: ['Short', 'Medium', 'Long'], urgent: 'Stuck right now? First call your car insurer or your car dealer: they may move it for free.', about: (m: string) => `about SAR ${m}`, usually: (a: string, b: string) => `usually SAR ${a} to ${b}`,
    details: 'How the figure is built', rowsDist: 'Distance used', rowsBase: 'Before truck, vehicle and time', rowsF: 'Truck, vehicle and time factor', rowsRec: 'Pulling a car out of sand or a ditch',
    fromTo: (a: string, b: string) => `SAR ${a} to ${b}`, km: 'km',
    before: 'Before you call', tips: ['Agree the full price: driving out, loading, unloading and waiting.', 'Ask which truck he has: standard or hydraulic.', 'Do not pay before your car is loaded.'],
    wa: 'Send the price on WhatsApp', find: 'How do I find a tow truck?', findTips: ['Ask the nearest workshop: many know a tow-truck driver nearby.'], findAds: 'Classified ad sites, such as', findAdsSites: ['OpenSooq', 'Mstaml'], waText: (d: string, m: string, a: string, b: string) => `Hello, I need a tow truck: ${d}. The fair price is about SAR ${m} (usually ${a} to ${b}). What is your price including driving out and loading?`,
    note: 'Saudi Arabia has no official tow-truck tariff.', privacy: 'We do not ask for your name, number or location.', how: 'How we estimate',
    day1: 'daytime', night1: 'at night', in: 'in',
  },
};
const isCity = (v: string): v is CityId => v in P.cities;
const MONTHS = { ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
const monthYear = (iso: string, lang: 'ar' | 'en') => `${MONTHS[lang][Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

export default function SathaCalc({ mode: m0 = 'city', city: c0, from: f0, to: t0, truck: tr0 = 'flatbed', km: k0 = 15, methodHref, idPrefix = 's', lang = 'ar', story = false }: Props) {
  const L = T[lang];
  const en = lang === 'en';
  const from0: CityId | '' = f0 ?? c0 ?? '', to0: CityId | '' = t0 ?? '';
  const [mode, setMode] = useState<Mode>(m0);
  const city = c0;
  const [from, setFrom] = useState<CityId | ''>(from0);
  const [to, setTo] = useState<CityId | ''>(to0);
  const [kmCity, setKmCity] = useState(k0);
  const [kmRoute, setKmRoute] = useState(from0 && to0 ? roadKm(from0, to0) : 0);
  const [truck, setTruck] = useState<Truck>(tr0);
  const [vehicle, setVehicle] = useState<Vehicle>('sedan');
  const [night, setNight] = useState(false);
  const [rec, setRec] = useState(false);
  const [timeAuto, setTimeAuto] = useState(true);
  const [kmOpen, setKmOpen] = useState(false);
  const [kmOpenR, setKmOpenR] = useState(false);
  const [pos, setPos] = useState<number | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const calc = document.querySelector(`[data-calc="satha-${idPrefix}"]`);
    if (!calc || !('IntersectionObserver' in window)) return;
    // Testeurs naïfs (5e passage) : la barre cachait l'aide et les champs. Elle n'apparaît qu'une fois tout le calculateur passé.
    const io = new IntersectionObserver(([x]) => { const on = !x.isIntersecting && x.boundingClientRect.top < 0; setShowBar(on); document.body.classList.toggle('barre-prix', on); });
    io.observe(calc);
    return () => { io.disconnect(); document.body.classList.remove('barre-prix'); };
  }, []);
  const pickRoute = (f: CityId | '', t: CityId | '') => { setFrom(f); setTo(t); setPos(null); if (f && t) setKmRoute(roadKm(f, t)); };
  useEffect(() => {
    // Pastille « على الطريق السريع » (CityChips) : passe le premier calculateur de la page en mode route.
    const go = (ev: Event) => {
      if (!(ev.target as Element).closest?.('[data-mode-route]')) return;
      const me = document.querySelector(`[data-calc="satha-${idPrefix}"]`);
      if (!me || document.querySelector('[data-calc]') !== me) return;
      setMode('route'); me.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    document.addEventListener('click', go); return () => document.removeEventListener('click', go);
  }, []);
  useEffect(() => {
    setNight(isNight(new Date().getHours()));
    const u = readParams(window.location.search);
    if (!u.toString()) return;
    const md = str(u, 'm', m0); if (md === 'city' || md === 'route') setMode(md);
    const f = str(u, 'f', ''), t = str(u, 't', '');
    if (isCity(f)) setFrom(f); if (isCity(t)) setTo(t);
    { const k = num(u, 'k', k0); setKmCity(k); if (![5, 15, 30].includes(k)) setKmOpen(true); } if (u.get('kr')) setKmRoute(num(u, 'kr', 0));
    const tr = str(u, 'tr', tr0); if (tr in P.truck) setTruck(tr as Truck);
    const v = str(u, 'v', 'sedan'); if (v in P.vehicle) setVehicle(v as Vehicle);
    if (u.get('n') === '1') { setNight(true); setTimeAuto(false); } if (u.get('v') || u.get('r')) setMoreOpen(true); setRec(u.get('r') === '1');
  }, []);
  useEffect(() => { updateURL(mode === 'city' ? { m: mode, k: kmCity, tr: truck, v: vehicle, n: night ? 1 : undefined, r: rec ? 1 : undefined } : { m: mode, f: from || undefined, t: to || undefined, kr: kmRoute || undefined, tr: truck, v: vehicle, n: night ? 1 : undefined, r: rec ? 1 : undefined }); }, [mode, kmCity, from, to, kmRoute, truck, vehicle, night, rec]);

  const km = mode === 'city' ? kmCity : kmRoute;
  const e = estimate({ km, truck, vehicle, night, recovery: rec });
  const n = (x: number) => (en ? formatNumber(x, 0, lang) : String(Math.round(x))); // 13e passage : « 1080 » sans virgule en arabe
  const id = (k: string) => `${idPrefix}-${k}`;
  const cname = (c: CityId) => (en ? P.cities[c].en : P.cities[c].ar);
  const cities = CITY_IDS.map((c) => ({ value: c, label: cname(c) })).sort((a, b) => a.label.localeCompare(b.label, lang));
  const nTruck = (Object.keys(P.truck) as Truck[]).map((k) => ({ value: k, label: L.trucks[k] }));
  const nVeh = (Object.keys(P.vehicle) as Vehicle[]).map((k) => ({ value: k, label: L.vehicles[k] }));
  const band = kmCity < 10 ? 0 : kmCity <= 25 ? 1 : 2;

  // 12e passage : les deux villes d'abord ; pas de prix « à vous » avant (le champ km est un lien secondaire, comme en ville).
  const pair = mode === 'route' && !!from && !!to;
  const ready = mode === 'city' || kmRoute > 0;
  const where = mode === 'city' ? (city ? cname(city) : '') : pair ? L.route2(cname(from as CityId), cname(to as CityId)) : L.onRoadW;
  const label = mode === 'route' ? `${L.head}${en ? ': ' : ': '}${where}` : city ? L.inCity(cname(city)) : L.inTownHead;
  const whereW = `${mode === 'route' ? where : city ? L.inW(cname(city)) : L.inTownW} ${night ? L.night1 : L.day1}${L.truckIn[truck]}`;
  const full = pair ? roadKm(from as CityId, to as CityId) : 0;
  const posKm = pair ? ([[L.nearC(cname(from as CityId)), 1], [L.mid, 0.5], [L.nearC(cname(to as CityId)), 0.15]] as Array<[string, number]>).map(([t, f]) => [t, Math.max(10, Math.round(full * f))] as [string, number]) : [];
  const jmE = estimate({ km: roadKm('jeddah', 'makkah'), truck: 'flatbed', vehicle: 'sedan', night: false, recovery: false });
  const preset = mode === 'city' ? L.nearOpts.find(([, , k]) => k === kmCity) : undefined;
  const tod = night ? L.night1 : L.day1;
  const sep = en ? ', ' : '، ';
  const liveCtx = mode === 'city' ? (preset ? preset[3] : L.dKm(n(km))) : `${n(kmRoute)} ${L.km}`;
  const chip = (
    <button type="button" onClick={() => document.querySelector(`[data-calc="satha-${idPrefix}"] [data-resultat]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      className="w-full rounded-lg border border-accent-200 bg-accent-50 px-3 py-2 text-start text-base text-navy-900 lg:hidden sm:col-span-2">
      {!ready ? <>{L.needPair} <span className="text-sm text-navy-700">{L.exPair(n(roadKm('jeddah', 'makkah')), n(jmE.mid))}</span></>
        : <>{L.live[0](whereW)}<strong key={e.mid} className="flash-prix tabular-nums">{n(e.mid)}</strong>{L.live[1](liveCtx)}</>}
    </button>
  );
  const form = (
    <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
      {chip}
      <p className="-mt-3 text-sm text-navy-800 sm:col-span-2">{L.formHint}</p>
      <div className="sm:col-span-2">
        <span id={id('mode-label')} className="mb-1 block text-sm font-medium text-navy-700">{L.mode}</span>
        <div role="group" aria-labelledby={id('mode-label')} className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-1 rounded-lg border border-navy-300 bg-white p-1">
          {(['city', 'route'] as Mode[]).map((md) => (
            <button key={md} type="button" aria-pressed={mode === md} onClick={() => { setMode(md); }}
              className={`h-full rounded-md px-1 py-2.5 text-center text-sm font-medium transition-colors ${mode === md ? 'bg-accent-600 text-white' : 'text-navy-700 hover:bg-navy-50'}`}>{md === 'city' ? L.city : L.route}</button>
          ))}
        </div>
      </div>
      {mode === 'route' && (
        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:col-span-2 sm:grid-cols-2">
          <SelectField id={id('from')} label={L.from} value={from} onChange={(v) => { if (isCity(v)) pickRoute(v, v === to ? from : to); }} options={from ? cities : [{ value: '', label: L.pick }, ...cities]} />
          <SelectField id={id('to')} label={L.to} help={L.toHelp} value={to} onChange={(v) => { if (isCity(v)) pickRoute(v === from ? to : from, v); }} options={to ? cities : [{ value: '', label: L.pick }, ...cities]} />
          {pair && (
            <div className="sm:col-span-2" role="group" aria-labelledby={id('pos-label')}>
              <span id={id('pos-label')} className="mb-1 block text-sm font-medium text-navy-700">{L.whereQ}</span>
              <div className="grid grid-cols-3 gap-1 rounded-lg border border-navy-300 bg-white p-1">
                {posKm.map(([t, k], i) => (
                  <button key={t} type="button" aria-pressed={pos === i} onClick={() => { setPos(i); setKmRoute(k); }}
                    className={`h-full rounded-md px-1 py-2 text-center text-sm font-medium transition-colors ${pos === i ? 'bg-accent-600 text-white' : 'text-navy-700 hover:bg-navy-50'}`}>
                    <span className="block">{t}</span><span className="block text-xs font-normal">{n(k)} {L.km}</span>
                  </button>
                ))}
              </div>
              {pos !== null && <span className="mt-1 block text-base font-semibold text-navy-900">{L.left(n(kmRoute))}</span>}
              <span className="mt-1 block text-sm text-navy-800">{L.posHelp}</span>
            </div>
          )}
          <details className="sm:col-span-2" open={kmOpenR} onToggle={(ev) => setKmOpenR((ev.target as HTMLDetailsElement).open)}>
            <summary className="cursor-pointer list-none text-sm font-medium text-accent-700 underline [&::-webkit-details-marker]:hidden">{pair ? L.kmEdit : L.kmLink}</summary>
            {kmOpenR && <div className="mt-2 grid sm:grid-cols-2"><NumberField id={id('km')} label={L.dist} value={kmRoute} onChange={(v) => setKmRoute(v)} unit={L.km} max={P.price.maxKm} /></div>}
          </details>
        </div>
      )}
      {mode === 'city' && (
        <div className="sm:col-span-2" role="group" aria-labelledby={id('near-label')}>
          <span id={id('near-label')} className="block text-sm font-medium text-navy-700">{L.near}</span>
          <span className="mb-1 block text-[15px] text-navy-900">{L.nearHelp}</span>
          <div className="grid grid-cols-3 gap-1 rounded-lg border border-navy-300 bg-white p-1">
            {L.nearOpts.map(([t, s, k], i) => (
              <button key={t} type="button" aria-pressed={band === i} onClick={() => { setKmCity(k); }}
                className={`h-full rounded-md px-1 py-2 text-center text-sm font-medium transition-colors ${band === i ? 'bg-accent-600 text-white' : 'text-navy-700 hover:bg-navy-50'}`}>
                <span className="block">{t}</span><span className="block text-xs font-normal">{s}</span>
              </button>
            ))}
          </div>
          <span className="mt-1 block text-[15px] text-navy-900">{L.nearHint}</span>
        </div>
      )}
      {mode === 'city'
        ? <details className="sm:col-span-2" open={kmOpen} onToggle={(ev) => setKmOpen((ev.target as HTMLDetailsElement).open)}>
            <summary className="cursor-pointer list-none text-sm font-medium text-accent-700 underline [&::-webkit-details-marker]:hidden">{L.exact}</summary>
            {kmOpen && <div className="mt-2 grid sm:grid-cols-2"><NumberField id={id('km')} label={L.dist} value={km} onChange={(v) => { setKmCity(v); }} unit={L.km} max={P.price.maxKm} help={L.distHelpCity} /></div>}
          </details>
        : null}
      <SelectField id={id('truck')} label={L.truck} value={truck} onChange={(v) => { if (v in P.truck) setTruck(v as Truck); }} options={nTruck} help={truck === 'hydraulic' ? L.hydHelp(n(estimate({ km: 15, truck: 'hydraulic', vehicle: 'sedan', night: false, recovery: false }).mid - estimate({ km: 15, truck: 'flatbed', vehicle: 'sedan', night: false, recovery: false }).mid)) : L.truckHelps[truck]} className="sm:col-span-2" />
      <SelectField id={id('time')} label={L.time} help={timeAuto ? L.timeAuto : undefined} value={night ? 'n' : 'd'} onChange={(v) => { setTimeAuto(false); setNight(v === 'n'); }} options={[{ value: 'd', label: L.day }, { value: 'n', label: L.night }]} />
      {/* Champs facultatifs repliés (berline, pas de sable par défaut) ; jour/nuit reste visible (décision du 2026-11-23). */}
      <details className="sm:col-span-2" open={moreOpen} onToggle={(ev) => setMoreOpen((ev.target as HTMLDetailsElement).open)}>
        <summary className="cursor-pointer list-none text-[15px] font-medium text-accent-700 underline [&::-webkit-details-marker]:hidden">{L.moreOpts}</summary>
        <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <SelectField id={id('veh')} label={L.vehicle} value={vehicle} onChange={(v) => { if (v in P.vehicle) setVehicle(v as Vehicle); }} options={nVeh} />
        <SelectField id={id('rec')} label={L.rec} value={rec ? 'y' : 'n'} onChange={(v) => { setRec(v === 'y'); }} options={[{ value: 'n', label: L.recNo }, { value: 'y', label: L.recYes }]} />
        </div>
      </details>
    </div>
  );
  const ctx = L.ctx(L.vehShort[vehicle], preset ? L.dCity(L.bands[band], preset[3]) : L.dKm(n(km)), night ? L.night1 : L.day1, truck === 'flatbed' ? '' : L.truckShort[truck]);
  const maps = `https://www.google.com/maps/search/${encodeURIComponent('سطحة')}${city || (mode === 'route' && from) ? `+${encodeURIComponent(P.cities[(city || from) as CityId].ar)}` : ''}`;
  const desc = `${L.truckShort[truck]}، ${L.vehShort[vehicle]}، ${n(km)} ${L.km}، ${night ? L.night1 : L.day1}${where ? ` ${mode === 'city' ? `${L.in} ` : ''}${where}` : ''}`.replace(/، /g, en ? ', ' : '، ');
  const wa = `https://wa.me/?text=${encodeURIComponent(L.waText(desc, n(e.mid), n(e.low), n(e.high)))}`;
  const ad = city ? P.observations.find((o) => o.city === city && !o.to && o.kind === 'ad') : undefined;
  const bandOf = (k: number) => (k < 10 ? 0 : k <= 25 ? 1 : 2);
  // Testeurs naïfs (8e passage) : l'annonce n'est montrée que si elle tombe dans la tranche choisie, sinon elle contredit le chiffre affiché.
  const showAd = mode === 'city' && !!ad && bandOf(kmCity) === bandOf(ad.km ?? 15);
  const adRef = ad ? estimate({ km: ad.km ?? 15, truck: 'flatbed', vehicle: 'sedan', night: false, recovery: false }) : undefined;
  const adInside = !!ad && !!adRef && ad.price >= adRef.low && ad.price <= adRef.high;
  const result = (
    <>
      {ready ? <div key={e.mid} className="flash-prix scroll-mt-28"><Head label={label} value={L.about(n(e.mid))} sub={L.usually(n(e.low), n(e.high))} /></div>
        : <><p className="text-lg font-semibold text-navy-900">{L.needPair}</p><p className="mt-1 text-sm text-navy-700">{L.exPair(n(roadKm('jeddah', 'makkah')), n(jmE.mid))}</p></>}
      <p className="mt-1 text-sm text-navy-800">{L.privacy}</p>
      {ready && <p className="mt-1 text-sm text-navy-900">{ctx}</p>}
      {showAd && ad && city && <p className="mt-1 text-sm text-navy-900">{L.realAd(cname(city), n(ad.price), n(ad.km ?? 15), adInside)} <a href={P.sources[ad.source].url} target="_blank" rel="nofollow noopener noreferrer" className="text-xs text-accent-700 underline">{L.source}</a></p>}
      <p className="mt-3 text-base font-semibold text-navy-900">{L.insure}</p>
      <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-2 block rounded-md bg-accent-600 px-3 py-2.5 text-center text-base font-semibold text-white hover:bg-accent-700">{L.maps}</a>
      <span className="mt-1 block text-[15px] text-navy-900 lg:hidden">{L.mapsNote}</span>
      <span className="mt-1 hidden text-[15px] text-navy-900 lg:block">{L.mapsNoteDesk}</span>
      <span className="mt-1 block text-[15px] text-navy-900">{L.awayNote}</span>
      {/* Testeurs naïfs (9e passage) : ce bloc était replié et personne ne l'ouvrait ; il est ouvert, sous la carte. */}
      <div className="mt-3 rounded-md border border-navy-200 bg-white p-3 text-sm">
        <p className="font-semibold text-navy-900">{L.more}</p>
        <ul className="mt-1 list-disc space-y-1 ps-5 text-navy-800">
          <li>{L.mapTip}</li>
          {mode === 'route' && <li>{L.highway}</li>}
          {L.findTips.map((t) => <li key={t}>{t}</li>)}
          <li>{L.findAds} <a href={P.sources.opensooqRiyadhCat.url} target="_blank" rel="nofollow noopener noreferrer" className="underline">{L.findAdsSites[0]}</a> {en ? 'and' : 'و'}<a href={P.sources.mstamlDammam.url} target="_blank" rel="nofollow noopener noreferrer" className="underline">{en ? ' ' : ''}{L.findAdsSites[1]}</a>.</li>
        </ul>
      </div>
      {ready && <p className="mt-3 text-base font-medium text-navy-900">{L.step3(n(e.high))}</p>}
      {ready && mode === 'route' && <p className="mt-1 text-sm text-navy-900">{L.roadNego}</p>}
      <ul className="mt-3 space-y-1 text-sm text-navy-900">{L.tips3.map((t) => <li key={t}>✓ {t}</li>)}</ul>
      {ready && <div className="mt-3">
        <a href={wa} target="_blank" rel="noopener" className="mt-2 block rounded-md border border-accent-600 px-3 py-2 text-center text-sm font-semibold text-accent-700 hover:bg-accent-50">{L.wa}</a>
        <span className="mt-1 block text-sm text-navy-800">{L.waHelp}</span>
      </div>}
      <p className="mt-3 text-[15px] text-navy-900 sm:text-base">{L.basedOn(monthYear(LAST_UPDATED, lang))} {L.note} <a href={methodHref} className="underline">{L.how2}</a></p>
    </>
  );
  const bar = showBar && ready && (
    // Barre demandée par les testeurs naïfs (4e passage) : le résultat sortait de l'écran pendant la saisie ; masquée dès que la carte résultat est visible, la page reçoit un padding (classe barre-prix).
    <div data-bas-ecran-admis className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-accent-200 bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-2px_8px_rgba(0,0,0,0.08)] lg:hidden">
      <button type="button" onClick={() => document.querySelector(`[data-calc="satha-${idPrefix}"] [data-resultat]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="flex min-w-0 flex-col items-start text-start"><span className="truncate text-xs text-navy-800">{label}</span><span key={e.mid} className="flash-prix tabular-nums text-lg font-bold text-navy-900">{L.about(n(e.mid))}</span></button>
      <a href={maps} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-md bg-accent-600 px-3 py-2 text-sm font-semibold text-white">{L.maps}</a>
    </div>
  );
  return <>{<Shell id={`satha-${idPrefix}`} form={form} result={result} />}{story && <p className="mt-3 text-base text-navy-900">{L.story} {L.jm(n(jmE.low), n(jmE.high), monthYear(LAST_UPDATED, lang))} <a href={`${en ? '/en/' : '/ar/'}#qissa-800`} className="underline">{L.storyLink}</a></p>}{bar}</>;
}
