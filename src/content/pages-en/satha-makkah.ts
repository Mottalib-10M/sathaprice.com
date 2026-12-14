import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-makkah', slug: 'tow-truck-makkah', nav: 'Tow truck in Makkah', card: 'Tow-truck prices in Makkah, the effect of Ramadan and Hajj, and trips to Jeddah and Taif.',
  title: 'Tow truck Makkah price: normal days, Ramadan and Hajj',
  description: 'Estimated tow-truck price in Makkah by distance, vehicle and time, trips to Jeddah and Taif, and why prices rise during Ramadan and Hajj and how to plan.',
  h1: 'Tow truck in Makkah: the fair price and the seasons',
  intro: (h) => `${h.cityLine('makkah')}. Tow truck price in Makkah, at a glance. In Makkah, roads and traffic change with the seasons. Work out the fair price for a normal day, then allow for the season.`,
  resume: (h) => {
    const s = h.est(15), mt = h.rt('makkah', 'taif'), jm = h.rt('makkah', 'jeddah');
    return `The tow-truck price in Makkah depends on two things: distance, as everywhere, and the season. On ordinary days we estimate a ${h.km(15)} tow within Makkah on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}, the trip to Jeddah at ${h.range(jm.low, jm.high)}, and to Taif at ${h.range(mt.low, mt.high)}. During Ramadan and Hajj many roads around the central area close, getting to you takes longer, and demand rises, so expect prices above these ranges, something the calculator cannot know. There is no official tow-truck tariff, so these are estimates to help you compare, and the binding price is the one you agree with the driver before loading. Pilgrims who drive to Makkah from another city are well advised to know these figures before they arrive, because a car that breaks down in heavy traffic calls for a quick decision.`;
  },
  faqs: (h) => [
    { q: 'Do tow-truck prices in Makkah rise in Ramadan and Hajj?', a: 'Usually, yes, though we have no dated figures that measure by how much. The reason is plain: traffic diversions and road closures around the Haram lengthen the driver\'s trip, and demand grows with the number of visitors. If you can, move the car after the peak, or order the truck early in the morning when traffic is lighter.' },
    { q: 'Can a tow truck reach the central area around the Haram?', a: 'Vehicle access to the central area is controlled and becomes very tight in season. If your car breaks down near the Haram, ask the driver before he sets off whether he can reach you, or agree on a nearby point where loading is allowed. That one question saves a long wait and an extra charge on arrival.' },
    { q: 'How much is a tow from Makkah to Taif?', a: `We estimate the trip, about ${h.km(h.roadKm('makkah', 'taif'))} on our map calculation, at ${h.range(h.rt('makkah', 'taif').low, h.rt('makkah', 'taif').high)} for a small car in daytime. The road climbs the escarpment, and the Al Sail route is longer than the Al Hada route, so if the driver takes Al Sail, change the distance in the calculator.` },
  ],
  body: (h) => `<h2>Tow truck price in Makkah on ordinary days</h2>
<p>Outside the seasons, Makkah behaves like any mid-sized city: trips between districts are fairly short, workshops sit on the outskirts, and most long tows run to Jeddah along the expressway. The table gives the estimated price by distance in town.</p>
${h.cityTable('Estimated tow-truck price within Makkah by distance (outside peak seasons)')}
<h2>The seasons, and what the calculator cannot know</h2>
<p>In the last ten nights of Ramadan and during Hajj, the whole traffic map changes: roads close, lanes are reserved for buses, and congestion adds hours. A tow driver prices that time in. The calculator only counts distance, truck type and time of day, so treat its range as a floor in season and add a margin before you negotiate. The ${h.src('alwatanTow', 'Al Watan report')} also shows that the Jeddah–Makkah road has seen SAR 800 asked for a trip whose going rate was 150, so overcharging happens on ordinary days too.</p>
<h2>From Makkah to nearby cities</h2>
${h.routesFrom('makkah', 8)}
${h.obsTable('makkah')}
<h2>Car removed or towed away?</h2>
<p>If your car is not where you left it, it may have been removed for illegal parking or for being abandoned. That is done by the municipality under a ${h.src('momahTow', 'Ministry of Municipalities and Housing guide')}, not by a private tow truck, so ask the municipality or traffic police where it is held and what the fees are.</p>`,
});
