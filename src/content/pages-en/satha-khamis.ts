import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-khamis', slug: 'tow-truck-khamis-mushait', nav: 'Tow truck in Khamis Mushait', card: 'Tow-truck prices in Khamis Mushait and trips to Abha, Najran and Bisha.',
  title: 'Tow truck Khamis Mushait price: Abha, Najran, Bisha',
  description: 'Estimated tow-truck price in Khamis Mushait by distance, time and vehicle, trips to Abha, Najran, Bisha and Riyadh, and how the flat eastern roads compare.',
  h1: 'Tow truck in Khamis Mushait: the city and the eastern road',
  intro: (h) => `${h.cityLine('khamis')}. Tow truck price in Khamis Mushait, at a glance. Khamis Mushait is flatter than Abha, and its eastern roads are open. Work out your trip.`,
  resume: (h) => {
    const s = h.est(15), kn = h.rt('khamis', 'najran'), kr = h.rt('khamis', 'riyadh');
    return `Khamis Mushait is the most populous city in Asir, on a plateau flatter than neighbouring Abha, and from it the road runs east towards Najran, Bisha and Riyadh. We estimate a ${h.km(15)} tow within Khamis Mushait on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}. To Najran we estimate ${h.range(kn.low, kn.high)}, and to Riyadh, a very long trip, ${h.range(kr.low, kr.high)}. Unlike the western passes below Abha, the eastern roads from Khamis Mushait are fairly flat, so our calculated distance is closer to reality. There is no official tow-truck tariff in the Kingdom; these are estimates from our general rule for comparison, and you pay what you agree with the driver before loading, so ask him for the whole amount.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow from Khamis Mushait to Najran?', a: `We estimate the trip, about ${h.km(h.roadKm('khamis', 'najran'))} on our calculation, at ${h.range(h.rt('khamis', 'najran').low, h.rt('khamis', 'najran').high)} for a small car in daytime. For comparison, Al Watan reported a going rate of ${h.m(600)} from Jeddah to Najran, which is much further; that figure sits near the bottom of our range for that distance.` },
    { q: 'Is a tow truck in Khamis Mushait cheaper than in Abha?', a: 'In our estimate the rate per kilometre is the same in both cities. What differs is the distance: if the car and the workshop are both in Khamis Mushait the trip is shorter; if the workshop is in Abha, add the distance between the cities. Above all, call the nearest driver, because his trip out is part of the price.' },
    { q: 'How much is a tow from Khamis Mushait to Bisha?', a: `Bisha lies north of Khamis Mushait on the road to Riyadh. It is not in our city list, so enter the distance by hand: about 200 kilometres gives an estimate of ${h.range(h.est(200).low, h.est(200).high)} in daytime for a small car. Correct the figure with your map app.` },
  ],
  body: (h) => `<h2>Tow truck price within Khamis Mushait</h2>
<p>The city is fairly spread out, the distance across it can exceed twenty kilometres, and its industrial area is one of the largest in the south. The table gives the estimate by distance.</p>
${h.cityTable('Estimated tow-truck price within Khamis Mushait by distance')}
<h2>The eastern road</h2>
<p>From Khamis Mushait the Riyadh road runs through Bisha, and the Najran road heads south-east. Both are flat, and our distance on them is close to the odometer. To the west, the passes begin after ${h.a('satha-abha', 'Abha')}.</p>
${h.routesFrom('khamis', 8)}
<h2>A note on prices</h2>
<p>We have not yet found a dated tow-truck ad in Khamis Mushait. If you have a recent price with its source, send it to us and we will add it to the next collection.</p>`,
});
