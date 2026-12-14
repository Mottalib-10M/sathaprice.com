import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-abha', slug: 'tow-truck-abha', nav: 'Tow truck in Abha', card: 'Tow-truck prices in Abha, fog and mountain passes, and trips to Khamis Mushait, Jazan and Najran.',
  title: 'Tow truck Abha price: mountains, Khamis Mushait, Jazan',
  description: 'Estimated tow-truck price in Abha by distance, vehicle and time, trips to Khamis Mushait, Jazan and Najran, and why passes and fog add distance and cost.',
  h1: 'Tow truck in Abha: mountains, fog and the fair price',
  intro: (h) => `${h.cityLine('abha')}. Tow truck price in Abha, at a glance. In Asir, fog and mountain passes stretch distance and time. Work out the trip, and change the distance if you go down the pass.`,
  resume: (h) => {
    const s = h.est(15), ak = h.rt('abha', 'khamis'), aj = h.rt('abha', 'jazan');
    return `Abha, the capital of Asir, sits more than two thousand metres up, and its closest neighbour is Khamis Mushait, which almost joins it. We estimate a ${h.km(15)} tow within Abha on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}, and the trip to Khamis Mushait at ${h.range(ak.low, ak.high)}. Going down the Dhila pass towards Jazan makes the real distance longer than our calculation; we estimate Jazan at ${h.range(aj.low, aj.high)} before any adjustment. Thick fog in the highlands slows drivers and lengthens the trip. We have not yet found a dated ad in Abha, so these are estimates from our general rule, not an official tariff, since none exists in the Kingdom. Agree the full price with the driver before he loads your car.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow from Abha to Jazan?', a: `Our distance is about ${h.km(h.roadKm('abha', 'jazan'))}, and the estimate is ${h.range(h.rt('abha', 'jazan').low, h.rt('abha', 'jazan').high)} in daytime for a small car. The road goes down a very steep pass, so the odometer distance may be greater. Adjust it in the calculator, and ask the driver whether his truck is fit to take the pass loaded.` },
    { q: 'Does fog affect the tow-truck price in Abha?', a: 'It does not change the rate per kilometre, but it lengthens the time to reach you and makes some drivers refuse to go out or ask more, especially at night on mountain roads. If you break down in fog, keep clear of the traffic lane, use your hazards, and never stop just after a bend. Safety comes before price.' },
    { q: 'Should I call a tow truck from Abha or from Khamis Mushait?', a: 'The two cities are neighbours, and the driver nearest to you is best because his trip out is shorter. In our estimate the rate per kilometre is the same, but a driver five kilometres away may accept less than one twenty kilometres away. Ask each driver where he is right now.' },
  ],
  body: (h) => `<h2>Tow truck price within Abha</h2>
<p>Abha is built in terraces on the mountain slopes, and its roads climb and drop, so even in town the road distance is longer than the map distance. Enter what your map app says in the calculator.</p>
${h.cityTable('Estimated tow-truck price within Abha by distance')}
<h2>Mountain passes and trips south</h2>
<p>From Abha the Dhila pass drops to Tihamah and Jazan, and other passes lead towards Muhayil and the sea. These roads need a truck with good brakes and a driver used to them. To the north, the road to ${h.a('satha-taif', 'Taif')} runs a long way along the Sarawat ridge.</p>
${h.routesFrom('abha', 8)}
<h2>Summer season</h2>
<p>Abha's summer draws holidaymakers, the city gets crowded and breakdowns multiply on the passes. On those days the wait can be longer and the price higher. To compare with the neighbouring city, see ${h.a('satha-khamis', 'tow truck in Khamis Mushait')}.</p>`,
});
