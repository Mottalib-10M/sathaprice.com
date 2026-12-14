import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-tabuk', slug: 'tow-truck-tabuk', nav: 'Tow truck in Tabuk', card: 'Tow-truck prices in Tabuk, the very long trips to Madinah, Riyadh and Jeddah, and when a tow is worth it.',
  title: 'Tow truck Tabuk price: in town and on long-haul trips',
  description: 'Estimated tow-truck price in Tabuk by distance, time and vehicle, long trips to Madinah, Riyadh and Jeddah, and when a local repair beats a long-haul tow.',
  h1: 'Tow truck in Tabuk: long distances and what they cost',
  intro: (h) => `${h.cityLine('tabuk')}. Tow truck price in Tabuk, at a glance. Tabuk is far from every big city. Before moving your car hundreds of kilometres, work out the cost.`,
  resume: (h) => {
    const s = h.est(15), tm = h.rt('tabuk', 'madinah'), tr = h.rt('tabuk', 'riyadh');
    return `Tabuk lies in the north-west of the Kingdom, and the nearest large city is Madinah, about ${h.km(h.roadKm('tabuk', 'madinah'))} away. Within Tabuk we estimate a ${h.km(15)} tow on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}, much as in other cities. Trips out of town are another matter: to Madinah ${h.range(tm.low, tm.high)}, and to Riyadh ${h.range(tr.low, tr.high)}. At those figures the real question becomes whether to move the car or repair it in Tabuk. We have not yet found a dated tow-truck ad in Tabuk, so these figures come from our general rule; there is no official tariff, and the binding price is what you agree with the driver before loading. Fewer tow trucks operate in Tabuk than in the large cities, so knowing the fair range helps you negotiate.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow from Tabuk to Riyadh?', a: `Our calculated distance is about ${h.km(h.roadKm('tabuk', 'riyadh'))}, and we estimate ${h.range(h.rt('tabuk', 'riyadh').low, h.rt('tabuk', 'riyadh').high)} for a small car on a standard flatbed in daytime. Over that distance, car carriers that take several vehicles may be cheaper, but they wait until they are full before leaving.` },
    { q: 'Should I repair the car in Tabuk or move it to a bigger city?', a: 'Compare three figures: the tow cost from the calculator, the difference in repair price between Tabuk and the other city, and the value of the car. If the tow costs about as much as the saving, or more, repair locally. Ask the dealer in Tabuk whether it can order the part instead of you moving the car.' },
    { q: 'Do tow trucks work at night on the Tabuk roads?', a: 'Some do, but fewer, and the roads between Tabuk and other cities are long and empty at night. If you break down at night far from town, the driver may ask much more than our night estimate, because just getting to you is a long trip. Stay in the car somewhere safe and call several drivers before agreeing.' },
  ],
  body: (h) => `<h2>Tow truck price within Tabuk</h2>
<p>The city is mid-sized, and trips between districts and the industrial area are short. We do not yet have a dated advertised price from Tabuk, so the table uses the same rule we built from Riyadh, Dammam and Jeddah prices, assuming the price per kilometre is similar between cities.</p>
${h.cityTable('Estimated tow-truck price within Tabuk by distance')}
<h2>Long-haul trips</h2>
<p>Some of the longest tows in the Kingdom start from Tabuk. The driver prices in the trip there, the empty return, fuel and a full day of work, so do not expect a big discount per kilometre over long distances.</p>
${h.routesFrom('tabuk', 8)}
<h2>Weather in the north</h2>
<p>Tabuk winters are cold, and temperatures can drop below freezing in the highlands, which weakens batteries in the morning. Before ordering a tow, try a jump-start from another battery. For long trips to ${h.a('satha-madinah', 'Madinah')} or ${h.a('satha-hail', 'Hail')}, see their pages.</p>`,
});
