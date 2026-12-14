import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-dammam', slug: 'tow-truck-dammam', nav: 'Tow truck in Dammam', card: 'Tow-truck prices in Dammam and the Eastern Province, and trips to Khobar, Jubail, Al Ahsa and Riyadh.',
  title: 'Tow truck Dammam price: Eastern Province and Riyadh',
  description: 'Estimated tow-truck price in Dammam by distance, truck and time, with an advertised Dammam price we found and trips to Khobar, Jubail, Al Ahsa and Riyadh.',
  h1: 'Tow truck in Dammam: the Eastern Province and beyond',
  intro: (h) => `Tow truck price in Dammam by day: ${h.fmt(h.est(15))}, and the same in Khobar and Dhahran. To Jubail about ${h.num(h.rt('dammam', 'jubail').mid)}, to Al Ahsa about ${h.num(h.rt('dammam', 'hofuf').mid)}. Dammam prices are close to Riyadh and Jeddah; the price follows the distance, not the district.`,
  resume: (h) => {
    const s = h.est(15), dh = h.rt('dammam', 'hofuf'), dr = h.rt('dammam', 'riyadh');
    return `In Dammam we found an ad for a tow truck offering in-town trips at about ${h.m(150)}, close to the advertised prices in Riyadh. We therefore estimate a ${h.km(15)} tow on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}. Dammam, Khobar and Dhahran run into each other, so a trip between them usually stays within city range. The common long trips from Dammam are Al Ahsa, estimated at ${h.range(dh.low, dh.high)}, and Riyadh, about ${h.km(h.roadKm('dammam', 'riyadh'))} away, estimated at ${h.range(dr.low, dr.high)}. Saudi Arabia has no official tow-truck price, and these figures are estimates for comparison. What you pay is what you agree with the driver before he loads the car, so ask him for the full amount.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow from Dammam to Riyadh?', a: `The distance is about ${h.km(h.roadKm('dammam', 'riyadh'))} on the expressway, and we estimate ${h.range(h.rt('dammam', 'riyadh').low, h.rt('dammam', 'riyadh').high)} for a small car on a standard flatbed in daytime. An SUV or pickup raises that to about ${h.m(h.est(h.roadKm('dammam', 'riyadh'), 'flatbed', 'suv').mid)}, and a covered truck costs far more.` },
    { q: 'Will a tow truck take my car from Dammam to Bahrain?', a: 'Crossing the King Fahd Causeway involves customs and paperwork for the car in both countries, and few local drivers do it. The calculator does not include crossing fees or customs. If you need it, ask a licensed car transport company for a written quote listing every fee before you agree.' },
    { q: 'How much is a tow from Dammam to Jubail?', a: `Jubail is about ${h.km(h.roadKm('dammam', 'jubail'))} north, and we estimate ${h.range(h.rt('dammam', 'jubail').low, h.rt('dammam', 'jubail').high)} in daytime for a small car. The road is fast and straight, so our distance is close to reality, and it carries plenty of cars belonging to people who work in the industrial city.` },
  ],
  body: (h) => `<h2>Tow truck price in Dammam, Khobar and Dhahran: we count the distance, not the city name</h2>
<p>Anyone who lives in Dammam and works in Khobar knows the boundary is a line on a map. A tow driver does not price by city but by kilometres from the car to the destination, which is why we give you a table by distance rather than by district. The ad we found on ${h.src('mstamlDammam', 'the Mstaml classifieds site')} offers in-town Dammam trips at ${h.m(150)}.</p>
${h.cityTable('Estimated tow-truck price in Dammam, Khobar and Dhahran by distance')}
<h2>From Dammam to the Eastern Province and Riyadh</h2>
<p>The Eastern Province is vast: Al Ahsa to the south, Jubail, Ras Tanura and Hafar Al Batin to the north. Trips there are fairly long, and the Riyadh road is the busiest for people moving a car bought from the Eastern Province showrooms.</p>
<details class="lire-plus"><summary>Read more ▾</summary>
<p>Khobar is part of the same metro area, so we do not list it as an intercity trip: centre to centre is about ${h.km(h.roadKm('dammam', 'khobar'))}, a long in-town trip, priced in the table above.</p>
</details>
${h.routesFrom('dammam', 8, ['khobar'])}
${h.obsTable('dammam')}
<h2>Humidity and industrial roads</h2>
<p>High summer humidity wears out batteries and cooling systems, and industrial roads bring plenty of punctures. Before ordering a tow, ask whether the problem can be fixed on the spot. If your car is low, ask for a ${h.a('satha-hydraulic', 'hydraulic flatbed')}. The towing trucks' own equipment is covered by a ${h.src('sasoTR', 'SASO technical regulation')}.</p>`,
});
