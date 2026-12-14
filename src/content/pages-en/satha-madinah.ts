import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-madinah', slug: 'tow-truck-madinah', nav: 'Tow truck in Madinah', card: 'Tow-truck prices in Madinah and long trips to Jeddah, Yanbu, Tabuk and Qassim.',
  title: 'Tow truck Madinah price: in town and to Jeddah, Yanbu',
  description: 'Estimated tow-truck price in Madinah by distance, time and vehicle, long trips to Jeddah, Yanbu, Tabuk and Qassim, and the Jeddah going rate reported.',
  h1: 'Tow truck in Madinah: in town and on the long roads',
  intro: (h) => `${h.cityLine('madinah')}. Tow truck price in Madinah, at a glance. Madinah is far from the other big cities, so most costly tows from it are long. Work it out before you call.`,
  resume: (h) => {
    const s = h.est(15), mj = h.rt('madinah', 'jeddah'), my = h.rt('madinah', 'yanbu');
    return `Madinah is ringed by lava fields and hills, and its second and third ring roads link the districts, so tows within the city are of medium length. We estimate a ${h.km(15)} trip on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}. It is the long trips that push the bill up: to Yanbu, about ${h.km(h.roadKm('madinah', 'yanbu'))}, we estimate ${h.range(my.low, my.high)}, and to Jeddah, about ${h.km(h.roadKm('madinah', 'jeddah'))}, ${h.range(mj.low, mj.high)}; Al Watan reported a going rate of ${h.m(400)} between Jeddah and Madinah. These are estimates, because towing has no official tariff; they help you judge a fair price, and what you actually pay is what you agree with the driver before he loads the car. Visitors who drove in from far away face a choice: repair locally and stay longer, or tow the car home.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow from Madinah to Yanbu?', a: `We estimate ${h.range(h.rt('madinah', 'yanbu').low, h.rt('madinah', 'yanbu').high)} for a small car on a standard flatbed in daytime, over about ${h.km(h.roadKm('madinah', 'yanbu'))}. Yanbu is an industrial city with many workshops, and moving the car there may cost less than repairing it in Madinah if the part is in stock there, so ask the workshop first.` },
    { q: 'Is a tow truck in Madinah cheaper than in Riyadh or Jeddah?', a: `The price per kilometre is about the same across cities in our estimate; what differs is trip length. Madinah is smaller than Riyadh and Jeddah, so the typical in-town tow is shorter and usually comes to about ${h.m(h.est(15).mid)} in daytime. Intercity trips are long because the nearest big city is hundreds of kilometres away.` },
    { q: 'How much does it cost to move a car from Madinah to Tabuk?', a: `Tabuk is about ${h.km(h.roadKm('madinah', 'tabuk'))} by road, and we estimate ${h.range(h.rt('madinah', 'tabuk').low, h.rt('madinah', 'tabuk').high)} in daytime for a small car. On a trip that long, ask whether a driver is already heading back to Tabuk; he may accept less because he will not drive back empty.` },
  ],
  body: (h) => `<h2>Tow truck price within Madinah</h2>
<p>The three ring roads make most places easy to reach, and the central area around the Prophet's Mosque has vehicle restrictions in season, so if your car breaks down there, agree with the driver on a loading point he can reach. The table gives the estimate by distance.</p>
${h.cityTable('Estimated tow-truck price within Madinah by distance')}
<h2>Long trips from Madinah</h2>
<p>The nearest large city is Yanbu on the coast, then Jeddah to the south, Qassim and Hail to the east and north, and Tabuk to the north. Over these distances the driver prices in his empty return, so the rate per kilometre stays close to what it is on medium trips. The Jeddah going rate reported by ${h.src('alwatanTow', 'Al Watan')} sits inside our range for that trip.</p>
${h.routesFrom('madinah', 8)}
${h.obsTable('madinah')}
<h2>Before a long tow</h2>
<p>Photograph the car from every side, take your valuables out, and agree who travels with the car or where it is handed over. Ask how long the trip should take; over long distances the driver may stop to rest.</p>`,
});
