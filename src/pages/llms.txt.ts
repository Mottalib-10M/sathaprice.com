/** llms.txt (RECETTE §21) : ce qu'est le site, d'où viennent ses chiffres, ses pages. Construit depuis les données. */
import type { APIRoute } from 'astro';
import { PAGES, PAGES_EN } from '../lib/guides';
import { route } from '../i18n/routes';
import { SITE_URL, LAST_UPDATED } from '../data/site-config';
import { P } from '../lib/engine/params';
export const GET: APIRoute = () => {
  const lines = [
    '# سعر السطحة (Satha Price)',
    '',
    `> تقدير سعر السطحة (نقل السيارات وسحبها) في السعودية حسب المسافة ونوع السطحة والسيارة والوقت. لا توجد تسعيرة رسمية: النطاق مبني على ${P.observations.length} سعراً معلناً ومنشوراً مؤرخاً (السوق المفتوح، مستعمل، صحيفة الوطن)، رُصدت حتى ${P.retrieved_at}. السعر الأدنى ${P.price.low.base} ريال + ${Math.round(P.price.low.perKm * 100)} ريال لكل 100 كم، الأعلى ${P.price.high.base} ريال + ${Math.round(P.price.high.perKm * 100)} ريال لكل 100 كم. المسافات تقريبية. الناشر Radif Partners، مستقل، ليس شركة سطحات ولا جهة حكومية. آخر مراجعة ${LAST_UPDATED}.`,
    '',
    '## الصفحات',
    `- [حاسبة سعر السطحة](${SITE_URL}${route('home', 'ar')})`,
    ...PAGES.map((p) => `- [${p.nav}](${SITE_URL}${route(p.id, 'ar')}): ${p.card}`),
    `- [من أين جاءت هذه الأرقام؟](${SITE_URL}${route('method', 'ar')})`,
    '',
    '## English version',
    `- [Tow-truck price calculator](${SITE_URL}${route('home', 'en')})`,
    ...PAGES_EN.map((p) => `- [${p.nav}](${SITE_URL}${route(p.id, 'en')}): ${p.card}`),
    `- [How we estimate](${SITE_URL}${route('method', 'en')})`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
