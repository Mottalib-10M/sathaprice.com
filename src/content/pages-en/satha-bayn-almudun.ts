import { definePageEn } from '../../lib/guide-types';
import { CITY_IDS } from '../../lib/engine/params';
export default definePageEn({
  id: 'satha-bayn-almudun', slug: 'intercity-tow-truck', nav: 'Intercity tow truck', card: 'The price of moving a car between two cities by flatbed: distance and price for twenty Saudi cities.',
  title: 'Intercity tow truck price in Saudi Arabia: distances 2026',
  description: 'How much is a tow truck between two Saudi cities? Pick both to see the approximate distance and price range, with a table of the main routes and prices.',
  h1: 'Intercity tow-truck price: pick the two cities',
  intro: 'The intercity tow truck price in Saudi Arabia follows distance. Choose where the car starts and where it goes to see the approximate distance and price range. You can edit the distance.',
  resume: (h) => {
    const rj = h.rt('riyadh', 'jeddah'), rd = h.rt('riyadh', 'dammam'), dj = h.rt('dammam', 'jeddah');
    return `Moving a car by tow truck from one city to another costs far more than a trip in town, because the driver covers the distance twice: loaded, then empty on the way back. From the published prices we derived a rule: a call-out and loading fee of ${h.m(h.P.price.low.base)} to ${h.m(h.P.price.high.base)}, then ${h.per100}. On that basis we estimate Riyadh to Dammam at ${h.range(rd.low, rd.high)}, Riyadh to Jeddah at ${h.range(rj.low, rj.high)}, and Dammam to Jeddah, one of the longest common trips, at ${h.range(dj.low, dj.high)}, all for a small car on a standard flatbed in daytime. Distances come from the map plus a road margin. There is no official tariff, so these figures are for comparison, and the binding price is agreed before loading.`;
  },
  faqs: (h) => [
    { q: 'Why does an intercity tow cost more than I expected?', a: 'Because the driver prices the road there and back, his time, which can run to a whole day, fuel and any road charges. That is why the rate per kilometre barely falls on long trips. If you find a driver already heading back to your city, he may accept half the price because he would otherwise return empty.' },
    { q: 'Is a car carrier cheaper than a tow truck between cities?', a: 'Carriers that take several cars split the cost of the road between them, so they are usually cheaper per car. But they wait until they are full and run on their own schedule, and delivery can take days. A tow truck leaves at once with your car alone. If you are not in a hurry, ask car transport companies for their price and date.' },
    { q: 'How do I know the distance in the calculator is right?', a: `We compute it from the two cities' coordinates, add ${h.roadPct}% to allow for the road's bends, and round it to five kilometres. That is close on flat expressways and short of reality on mountain roads. Open your map app and type the real distance in the distance box if it differs.` },
    { q: 'What is the longest common tow-truck trip in Saudi Arabia?', a: `Between east and west, such as Dammam to Jeddah at about ${h.km(h.roadKm('dammam', 'jeddah'))}, or between north and south, such as Tabuk to Abha. Over those distances the price can reach ${h.m(h.rt('dammam', 'jeddah').high)} or more for a small car, so get quotes from several drivers and a car transport company before you decide.` },
  ],
  body: (h) => {
    const ids = CITY_IDS as readonly any[];
    const main = ['riyadh', 'jeddah', 'makkah', 'madinah', 'dammam'];
    const pairs: Array<[any, any]> = [];
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (main.includes(ids[i]) && main.includes(ids[j])) pairs.push([ids[i], ids[j]]);
    const rows = pairs.sort((p, q) => h.roadKm(p[0], p[1]) - h.roadKm(q[0], q[1])).map(([a, b]) => h.tripRow(a, b));
    return `<h2>Intercity tow truck price in Saudi Arabia: the five largest cities</h2>
<p>Riyadh, Jeddah, Makkah, Madinah and Dammam account for most long tows. The table lists every trip between them, from shortest to longest, for a small car. For an SUV or pickup, choose it in the calculator above: the price rises by about ten per cent.</p>
${h.tab(h.tripHead, rows, 'Estimated price, small car, daytime, between the main cities')}
<h2>Intercity prices we collected</h2>
<p>Most published intercity prices came from the ${h.src('alwatanTow', 'Al Watan report')} on tow trucks in Jeddah, plus a Riyadh ad for trips to Qassim. Everything we collected sits inside the standard-flatbed range, except the inflated SAR 800 request on the Makkah road; the Jeddah–Najran figure is near the bottom of the range.</p>
${h.obsTable(undefined, true)}
<h2>Distance is not everything</h2>
<p>On long trips the type of truck matters more: a covered truck for a luxury car from Riyadh to Jeddah can cost more than twice a standard one. Night raises the price too, because the driver faces hours on the road in the dark. Choose all of this in the calculator. For the difference between truck types, see ${h.a('satha-hydraulic', 'hydraulic and covered flatbeds')}.</p>
<h2>Before handing over the car for a long trip</h2>
<p>Put in writing with the driver, on paper or by message, the pickup point, the delivery point, the price, who receives the car, and the driver's number and truck plate. Photograph the car and the odometer before loading, and take out your valuables.</p>`;
  },
});
