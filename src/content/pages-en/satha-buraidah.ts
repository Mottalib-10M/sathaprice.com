import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-buraidah', slug: 'tow-truck-buraidah', nav: 'Tow truck in Buraidah', card: 'Tow-truck prices in Buraidah and Unaizah, and the trip to Riyadh for which we found an advertised price.',
  title: 'Tow truck Buraidah price: Qassim and Riyadh to Buraidah',
  description: 'How much is a tow truck in Buraidah and Qassim? Estimates by distance, vehicle and time, a Riyadh to Qassim ad we collected, and trips to Unaizah and Hail.',
  h1: 'Tow truck in Buraidah and Qassim: local trips and Riyadh',
  intro: (h) => `${h.cityLine('buraidah')}. Tow truck price in Buraidah, at a glance. Buraidah, Unaizah and Ar Rass are close together in Qassim. Choose the distance or the trip to Riyadh.`,
  resume: (h) => {
    const s = h.est(15), br = h.rt('buraidah', 'riyadh');
    return `Qassim is a broad farming region; Buraidah is its largest city, with Unaizah about thirty kilometres to the south. Within Buraidah we estimate a ${h.km(15)} tow on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}. The long trip most in demand to and from Qassim is Riyadh: we found a Riyadh ad offering transport to Qassim, Hail, Al Majmaah and Az Zulfi for about ${h.m(500)}, and our estimate for Buraidah to Riyadh, about ${h.km(h.roadKm('buraidah', 'riyadh'))} of road, is ${h.range(br.low, br.high)}, so the advertised price falls inside our range. No official body sets tow-truck prices, so these are estimates for comparison, and what you pay is what you agree with the driver before he loads your car.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow from Buraidah to Riyadh?', a: `We found an ad at about ${h.m(500)} for transport between Riyadh and Qassim. Our estimate is ${h.range(h.rt('buraidah', 'riyadh').low, h.rt('buraidah', 'riyadh').high)} for a small car on a standard flatbed in daytime. For an SUV or pickup we estimate about ${h.m(h.est(h.roadKm('buraidah', 'riyadh'), 'flatbed', 'suv').mid)}, and a covered truck costs much more.` },
    { q: 'How much is a tow between Buraidah and Unaizah?', a: `The distance between the centres is about thirty kilometres, so we estimate roughly ${h.m(h.est(30).mid)} in daytime for a small car, within ${h.range(h.est(30).low, h.est(30).high)}. If the car is on the southern edge of Buraidah the trip is shorter, so enter the real figure in the calculator.` },
    { q: 'Do tow trucks in Qassim move farm equipment?', a: 'A standard flatbed is built for vehicles up to about three and a half tonnes. Tractors and heavy farm machinery need equipment transporters, priced differently and not covered by the calculator. If you have a small truck or pickup, choose the matching vehicle type in the calculator.' },
  ],
  body: (h) => `<h2>Tow truck price within Buraidah</h2>
<p>Buraidah is flat and its roads fairly straight, so our calculated distances are close to reality. Trips in town are of medium length, and workshops cluster in the industrial area.</p>
${h.cityTable('Estimated tow-truck price within Buraidah by distance')}
<h2>Between Qassim and Riyadh</h2>
<p>The Buraidah–Riyadh road is one of the busiest for tow trucks, as many people in Qassim buy or repair their cars in Riyadh. The price we found in an ${h.src('opensooqRiyadh', 'ad on the OpenSooq classifieds site')} sits within our estimate.</p>
${h.obsTable('buraidah')}
${h.routesFrom('buraidah', 8)}
<h2>Before you call</h2>
<p>Say whether the car is in Buraidah, Unaizah, Ar Rass or Al Bukayriyah, because the distance between them changes the price. For trips north, see ${h.a('satha-hail', 'tow truck in Hail')}.</p>`,
});
