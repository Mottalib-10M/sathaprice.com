import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-hail', slug: 'tow-truck-hail', nav: 'Tow truck in Hail', card: 'Tow-truck prices in Hail, trips to Qassim, Riyadh and Al Jouf, and cars stuck in the sand.',
  title: 'Tow truck Hail price: in town and to Qassim and Riyadh',
  description: 'Estimated tow-truck price in Hail by distance, vehicle and time, trips to Buraidah and Riyadh, and what pulling a car out of the sand adds on desert trips.',
  h1: 'Tow truck in Hail: the city, the desert and northern roads',
  intro: (h) => `${h.cityLine('hail')}. Tow truck price in Hail, at a glance. Hail is the gateway to the northern desert. If your car is stuck in sand, say so in the calculator.`,
  resume: (h) => {
    const s = h.est(15), hb = h.rt('hail', 'buraidah'), hr = h.rt('hail', 'riyadh'), rec = h.est(15, 'flatbed', 'suv', false, true);
    return `Hail lies in northern Najd between the Aja and Salma mountains, and many people head from it into the desert in winter and spring. In town we estimate a ${h.km(15)} tow on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}. To Buraidah we estimate ${h.range(hb.low, hb.high)}, and to Riyadh ${h.range(hr.low, hr.high)}; we found a Riyadh ad listing Hail among its destinations at about ${h.m(500)}. On desert trips cars get stuck in sand, and pulling them out is a job of its own: an SUV stuck ${h.km(15)} away comes to about ${h.m(rec.mid)} with the tow, on our estimate. These figures are estimates, since there is no official tow-truck tariff, and you pay what you agree with the driver before he starts.`;
  },
  faqs: (h) => [
    { q: 'How much does it cost to pull a car out of the sand near Hail?', a: `We add ${h.range(h.P.recovery.low, h.P.recovery.high)} on top of the trip price to pull out a stuck car, which is our own estimate. The real price depends on how far the spot is from a paved road and on the ground, and some places a tow truck cannot reach at all and need a four-wheel drive with a tow rope first.` },
    { q: 'How much is a tow from Hail to Riyadh?', a: `Our calculated distance is about ${h.km(h.roadKm('hail', 'riyadh'))} via Qassim, and we estimate ${h.range(h.rt('hail', 'riyadh').low, h.rt('hail', 'riyadh').high)} for a small car on a standard flatbed in daytime. The ad we found offers ${h.m(500)} for destinations including Hail, near the bottom of our range for this distance.` },
    { q: 'Do I need a tow truck or a winch in the desert?', a: 'In the desert you first need the car pulled out onto firm ground, which is a job for a winch or a four-wheel drive. Then a flatbed loads it if it will not drive. Some drivers offer both, so ask about that and agree the full price before anyone goes off-road.' },
  ],
  body: (h) => `<h2>Tow truck price within Hail</h2>
<p>The city is mid-sized and flat, and trips between districts and the industrial area are short. The table gives the estimate.</p>
${h.cityTable('Estimated tow-truck price within Hail by distance')}
<h2>The desert and stuck cars</h2>
<p>The calculator has a box asking whether the car is stuck. Choose yes if it is in sand or a ditch and the amount is added on its own line. Also choose SUV or pickup if that is what you drive, since most desert vehicles are heavier than a sedan.</p>
${h.routesFrom('hail', 8)}
<h2>Northern roads</h2>
<p>From Hail, roads run north to Al Jouf and Arar, west to ${h.a('satha-tabuk', 'Tabuk')} and south to ${h.a('satha-buraidah', 'Qassim')}. Distances are long and tow trucks are scarce outside towns at night, so if you break down on the road after sunset, expect a longer wait and a higher price.</p>`,
});
