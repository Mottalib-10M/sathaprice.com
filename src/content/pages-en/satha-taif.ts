import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-taif', slug: 'tow-truck-taif', nav: 'Tow truck in Taif', card: 'Tow-truck prices in Taif, how the Al Hada and Al Sail roads change the distance, and trips to Makkah and Jeddah.',
  title: 'Tow truck Taif price: Al Hada road and trips to Makkah',
  description: 'Estimated tow-truck price in Taif by distance, vehicle and time, why the Al Hada and Al Sail roads lengthen the trip, and prices to Makkah and Jeddah.',
  h1: 'Tow truck in Taif: the mountain road and the fair price',
  intro: (h) => `${h.cityLine('taif')}. Tow truck price in Taif, at a glance. Taif sits on the mountain, and the road is longer than the line on the map. Change the distance if you know the route.`,
  resume: (h) => {
    const s = h.est(15), tm = h.rt('taif', 'makkah'), tj = h.rt('taif', 'jeddah');
    return `Taif sits high on the Sarawat mountains, and most long tows from it go down the escarpment towards Makkah and Jeddah. In town we estimate a ${h.km(15)} tow on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}. To Makkah we estimate ${h.range(tm.low, tm.high)}, and to Jeddah ${h.range(tj.low, tj.high)}. These distances come from the map plus a margin for the road, but the winding Al Hada road and the longer Al Sail road can make the real distance greater, so change it in the calculator if you know which way the driver will go. Saudi Arabia has no official tow-truck tariff; these are estimates for comparison, and you pay what you agree with the driver before loading, so ask him about the route too.`;
  },
  faqs: (h) => [
    { q: 'Does the Al Hada road change the tow price from Taif?', a: 'It can. Al Hada is shorter but winding and very steep, and some drivers prefer the longer Al Sail road with a heavy car or when Al Hada is closed for maintenance. Ask the driver which way he will go and adjust the distance in the calculator to compare his price with the real distance.' },
    { q: 'How much is a tow from Taif to Jeddah?', a: `We estimate the trip, about ${h.km(h.roadKm('taif', 'jeddah'))} on our calculation, at ${h.range(h.rt('taif', 'jeddah').low, h.rt('taif', 'jeddah').high)} for a small car on a standard flatbed in daytime. If the driver goes through Makkah or takes Al Sail, the real distance is longer, and the upper price rises by about ${h.m(h.hi100)} per extra 100 km.` },
    { q: 'Are tow trucks busier in Taif in summer?', a: 'Taif is a summer resort for people from Jeddah, Makkah and Riyadh, and climbing the mountain in the heat strains engines, cooling systems and brakes, so breakdowns multiply in summer and during holidays. Expect a longer wait on those days, and ask several drivers if the price is above the range.' },
  ],
  body: (h) => `<h2>Tow truck price within Taif</h2>
<p>Taif is a mid-sized city, and trips between districts and the workshops in Al Hawiyah and the industrial area are usually short. The price follows distance, as the table shows.</p>
${h.cityTable('Estimated tow-truck price within Taif by distance')}
<h2>Down the mountain: the real distance</h2>
<p>Our distance between two cities takes the line between their centres and multiplies it by a road factor. On flat land that factor is enough; on the mountain the road twists far more. That is why the distance box in the calculator can be edited: type in what your odometer or map app says and the result changes at once. The Makkah trip in particular has a history of overcharging, as ${h.src('alwatanTow', 'Al Watan')} reported.</p>
${h.routesFrom('taif', 8)}
<h2>Brakes and heat</h2>
<p>If the brakes feel weak on the way down, stop somewhere safe and do not carry on; a tow costs far less than an accident. If the engine overheats on the way up, switch it off and wait before deciding on a tow; a short rest may be enough.</p>`,
});
