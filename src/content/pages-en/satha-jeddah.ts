import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-jeddah', slug: 'tow-truck-jeddah', nav: 'Tow truck in Jeddah', card: 'Tow-truck prices in Jeddah and from Jeddah to Makkah, Madinah and Taif, with prices reported by Al Watan.',
  title: 'Tow truck Jeddah price: in town and to Makkah, Madinah',
  description: 'How much is a tow truck in Jeddah? Estimates by distance, truck and time, and the Jeddah to Makkah and Madinah prices reported by the Al Watan newspaper.',
  h1: 'Tow truck in Jeddah: in town and to Makkah and Madinah',
  intro: (h) => `${h.cityLine('jeddah')}. Jeddah stretches along the coast, so tows between north and south run long. Enter the distance to see the fair price.`,
  resume: (h) => {
    const s = h.est(15), jm = h.rt('jeddah', 'makkah'), jd = h.rt('jeddah', 'madinah');
    return `Jeddah runs a long way along the Red Sea, and a tow from Obhur in the north to the south of the city can exceed forty kilometres. A ${h.km(15)} tow in Jeddah on a standard flatbed for a small car in daytime is estimated at ${h.range(s.low, s.high)}. The trip most often asked for is Makkah: we estimate it at ${h.range(jm.low, jm.high)}, and Al Watan reported a going rate of ${h.m(150)}, while one driver asked a stranded motorist for ${h.m(800)}. From Jeddah to Madinah we estimate ${h.range(jd.low, jd.high)}, against a reported going rate of ${h.m(400)}. There is no official tariff, so these are figures to compare with before you agree a price with the driver; the binding price is the one you both accept before loading.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow from Jeddah to Makkah?', a: `We estimate ${h.range(h.rt('jeddah', 'makkah').low, h.rt('jeddah', 'makkah').high)} for a small car on a standard flatbed in daytime, over about ${h.km(h.roadKm('jeddah', 'makkah'))}. Al Watan reported a going rate of ${h.m(150)}. Anything close to ${h.m(800)} is overcharging in normal conditions, so get another quote before you accept.` },
    { q: 'What should I do if my car breaks down on the Jeddah–Makkah expressway?', a: 'Get out of the traffic lane, switch on the hazard lights and put the warning triangle behind the car. Check the fair price in the calculator before you call, and do not take the first driver who stops if his price is far off the range. The SAR 800 story in Al Watan started just like that.' },
    { q: 'How much does a tow from Jeddah to Madinah cost?', a: `The distance is about ${h.km(h.roadKm('jeddah', 'madinah'))}, and we estimate ${h.range(h.rt('jeddah', 'madinah').low, h.rt('jeddah', 'madinah').high)} for a small car on a standard flatbed in daytime. The going rate reported by Al Watan, ${h.m(400)}, falls inside the range. A covered truck for a luxury car on the same trip comes to about ${h.m(h.est(h.roadKm('jeddah', 'madinah'), 'covered').mid)}.` },
  ],
  body: (h) => `<h2>Tow truck price in Jeddah: distance sets it</h2>
<p>Most of Jeddah's large workshops cluster in the industrial areas south and east of the city, while residential districts stretch north to Obhur. Typical tows here are therefore longer than in smaller cities, and it is worth asking about a closer workshop before ordering the truck. The call-out and loading fee covers the driver coming out and loading; the rest is per kilometre, so the fair price rises from about ${h.m(h.est(15).mid)} for ${h.km(15)} to about ${h.m(h.est(50).mid)} for ${h.km(50)}.</p>
${h.cityTable('Estimated tow-truck price within Jeddah by distance')}
<h2>From Jeddah to Makkah, Madinah and the south</h2>
<p>Jeddah is the gateway to the Hijaz, and most of its intercity tows head for Makkah, Taif and Madinah, sometimes south. The ${h.src('alwatanTow', 'Al Watan report')} of May 2024 gave going rates: ${h.m(150)} to Makkah, ${h.m(400)} to Madinah and ${h.m(600)} to Najran. All three sit inside our range, Najran near its bottom, so treat that one as a good deal rather than the norm.</p>
${h.routesFrom('jeddah')}
${h.obsTable('jeddah')}
<h2>Tips for Jeddah</h2>
<p>Summer heat and humidity bring a wave of cooling and battery failures, and demand for tow trucks peaks around midday. If the problem is the battery, ask first for a jump-start on the spot; it costs far less than a tow. If your car is low, ask for a ${h.a('satha-hydraulic', 'hydraulic flatbed')} so the front does not scrape the ramp.</p>`,
});
