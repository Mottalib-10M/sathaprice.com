/** Aides d'écriture des pages : liens, montants tirés du moteur, tableaux, sources.
 *  Aucun prix n'est écrit en dur dans une page : il passe par le moteur (`est`, `route`). */
import { route, ROUTES } from '../i18n/routes';
import { P, CITY_IDS, type CityId, type SourceKey, type Truck, type Vehicle } from './engine/params';
import { estimate, roadKm, routeEstimate } from './engine/satha';
import { formatMoney, formatNumber, displayDate } from './format';
import { LAST_UPDATED } from '../data/site-config';
export type Lang = 'ar' | 'en';

const esc = (s: string | number) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;');
export function table(headers: string[], rows: Array<Array<string | number>>, caption?: string, lang: Lang = 'ar') {
  return `<div class="not-prose my-6 overflow-x-auto"><table class="journal w-full text-sm">${caption ? `<caption class="mb-2 text-start text-sm text-navy-800 max-sm:text-base">${caption}</caption>` : ''}<thead><tr>${headers.map((h) => `<th scope="col" class="px-3 py-2 text-start text-xs font-semibold text-navy-700">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td class="tabular-nums border-b border-navy-100 px-3 py-2 text-start text-navy-800">${typeof c === 'number' ? esc(formatNumber(c, 0, lang)) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function helpers(strict = false, lang: Lang = 'ar') {
  const en = lang === 'en';
  // 13e passage : pas de séparateur de milliers dans le texte arabe (« 1080 », pas « 1,080 »).
  const m = (n: number) => (en ? formatMoney(Math.round(n), 0, lang) : `${Math.round(n)}\u00a0ريال`);
  const num = (n: number, d = 0) => (en ? formatNumber(n, d, lang) : formatNumber(n, d, lang).replace(/,/g, ''));
  const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monthYear = (iso: string) => `${(en ? MONTHS_EN : MONTHS_AR)[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
  const date = (iso: string) => displayDate(iso, en ? 'en-SA' : 'ar-SA');
  const km = (n: number) => (en ? `${num(n)} km` : `${num(n)} كم`);
  const city = (id: CityId) => (en ? P.cities[id].en : P.cities[id].ar);
  /** Fourchette en toutes lettres (« من 110 إلى 170 ريال ») : jamais de tiret entre deux nombres en arabe, le sens
   *  de lecture l'inversait (testeurs naïfs du 2026-11-23). */
  const range = (lo: number, hi: number) => (en ? `SAR ${num(lo)} to ${num(hi)}` : `من ${num(lo)} إلى ${num(hi)} ريال`);
  /** Format unique d'un prix partout : « نحو X ريال، عادةً من A إلى B ريال ». Pas de « A–B » : en arabe l'algorithme bidi inversait l'ordre (9e passage). */
  const fmt = (e: { low: number; mid: number; high: number }) => (en ? `about SAR ${num(e.mid)}; usually SAR ${num(e.low)} to ${num(e.high)}` : `نحو ${num(e.mid)} ريال، عادةً من ${num(e.low)} إلى ${num(e.high)} ريال`);
  /** Un seul chiffre au kilomètre partout (testeurs naïfs, 3e passage) : par 100 km, sans décimale. */
  const lo100 = Math.round(P.price.low.perKm * 100), hi100 = Math.round(P.price.high.perKm * 100);
  const per100 = en ? `about SAR ${lo100} to ${hi100} per extra 100 km` : `من ${lo100} إلى ${hi100} ريال تقريباً لكل 100 كم إضافية`;
  const roadPct = Math.round((P.price.roadFactor - 1) * 100);
  /** Libellé d'un trajet : « من الدمام إلى الجبيل ». */
  const trip = (x: CityId, y: CityId) => (en ? `${city(x)} to ${city(y)}` : `من ${city(x)} إلى ${city(y)}`);
  /** Même fourchette dans une case de tableau, sans retour à la ligne. */
  const rangeCell = (lo: number, hi: number) => `<span class="whitespace-nowrap">${range(lo, hi)}</span>`;
  const a = (id: string, text: string) => {
    if (!ROUTES.some((r) => r.id === id)) { if (strict) throw new Error(`Page inconnue dans un lien : ${id}`); return text; }
    return `<a href="${route(id, lang)}">${text}</a>`;
  };
  const src = (k: SourceKey, text?: string) => `<a href="${P.sources[k].url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? P.sources[k].label[lang]}</a>`;
  const est = (kmv: number, truck: Truck = 'flatbed', vehicle: Vehicle = 'sedan', night = false, recovery = false) => estimate({ km: kmv, truck, vehicle, night, recovery });
  const rt = (x: CityId, y: CityId) => routeEstimate(x, y);
  /** Trajets au départ d'une ville vers les autres villes du jeu de données, du plus court au plus long. */
  /** Ligne compacte d'un trajet (2 colonnes : pas de fiches répétant les en-têtes sur mobile). */
  const tripRow = (x: CityId, y: CityId) => [`${trip(x, y)}<span class="block text-xs text-navy-700">${km(roadKm(x, y))} ${en ? 'by road, approx.' : 'تقريباً'}</span>`, fmt(rt(x, y))];
  const tripHead = en ? ['Trip', 'Price, standard flatbed'] : ['المشوار', 'السعر، سطحة عادية'];
  const routesFrom = (from: CityId, n = 10, skip: CityId[] = []) => {
    const to = CITY_IDS.filter((c) => c !== from && !skip.includes(c)).sort((x, y) => roadKm(from, x) - roadKm(from, y)).slice(0, n);
    return table(
      tripHead,
      to.map((c) => tripRow(from, c)),
      en ? `Estimated price, small car, daytime` : `سعر تقديري لسيارة صغيرة نهاراً`, lang);
  };
  /** Prix en ville selon la distance parcourue. */
  const cityTable = (cap?: string) => table(
    en ? ['Distance', 'Daytime', 'Night'] : ['المسافة', 'نهاراً', 'ليلاً'],
    [5, 15, 30, 50, 100].map((k) => [km(k), fmt(est(k)), fmt(est(k, 'flatbed', 'sedan', true))]),
    cap && `${cap} (${en ? 'standard flatbed, small car' : 'سطحة عادية، سيارة صغيرة'})`, lang)
    + `<p class="text-sm text-navy-800">${en ? 'Roughly the first 10 km are counted in the call-out and loading fee, so short and medium trips cost about the same.' : 'أول 10 كم تقريباً محسوبة في أجرة المجيء والتحميل، لذلك المشوار القصير والمتوسط سعرهما قريب.'}</p>`;
  /** Relevés de prix (annonces, presse) d'une ville, ou tous. */
  const obsTable = (c?: CityId, routesOnly = false) => table(
    en ? ['Price seen', 'What it was', 'Where', 'Date'] : ['السعر المرصود', 'ما هو', 'المصدر', 'التاريخ'],
    P.observations.filter((o) => (!c || o.city === c || o.to === c) && (!routesOnly || o.to)).map((o) => [m(o.price), (o.kind.startsWith('press') ? (en ? `Press report from ${o.seen.slice(0, 4)}: ` : `تقرير صحفي من ${o.seen.slice(0, 4)}: `) : '') + o.note[lang].replace(/^(صحيفة الوطن|Al Watan): /, ''), src(o.source, en ? P.sources[o.source].label.en.split(':')[0] : P.sources[o.source].label.ar.split(':')[0].split('،')[0]), date(o.seen)]),
    en ? 'Advertised and reported tow-truck prices behind our estimate' : 'أسعار السطحة المعلنة والمنشورة التي بُني عليها التقدير', lang);
  const tab = (headers: string[], rows: Array<Array<string | number>>, caption?: string) => table(headers, rows, caption, lang);
  /** Testeurs naïfs (8e passage) : même format de prix partout, calculé, en tête de chaque page ville. */
  const cityLine = (c: CityId) => (en ? `In ${city(c)} by day: ${fmt(est(15))}` : `داخل ${city(c)} نهاراً: ${fmt(est(15))}`);
  /** Un seul message hydraulique partout (testeurs naïfs, 9e passage). */
  const hydLine = () => { const x = num(est(15, 'hydraulic').mid - est(15).mid); return en ? `In town it adds about SAR ${x}; on long trips a little more.` : `داخل المدينة تزيد نحو ${x} ريالاً، وفي المشاوير الطويلة أكثر قليلاً.`; };
  /** Jeddah → Makkah : une seule phrase partout (11e passage). */
  const jmLine = () => { const e = rt('jeddah', 'makkah'), d = monthYear(LAST_UPDATED); return en ? `In the story a driver accepted SAR 150 after agreeing. The fair price is usually SAR ${num(e.low)} to ${num(e.high)}; under SAR ${num(e.low)} is an excellent price. (A 2024 story; prices reviewed in ${d})` : `في القصة قبل سائق 150 ريالاً بعد الاتفاق. السعر المعقول عادةً من ${num(e.low)} إلى ${num(e.high)} ريالاً؛ إن وجدت أقل من ${num(e.low)} ريالاً فهو سعر ممتاز. (قصة من 2024، والأسعار راجعناها في ${d})`; };
  return { P, m, num, cityLine, hydLine, jmLine, date, km, city, range, rangeCell, fmt, trip, tripRow, tripHead, per100, lo100, hi100, roadPct, a, src, est, rt, roadKm, routesFrom, cityTable, obsTable, tab, en };
}
export type Helpers = ReturnType<typeof helpers>;
