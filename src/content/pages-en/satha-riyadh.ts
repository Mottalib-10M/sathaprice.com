import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-riyadh', slug: 'tow-truck-riyadh', nav: 'Tow truck in Riyadh', card: 'Tow-truck prices in Riyadh by distance and time, and trips from Riyadh to Qassim, Dammam and Jeddah.',
  title: 'Tow truck Riyadh price: in town and to other cities',
  description: 'Estimated tow-truck (satha) price in Riyadh by distance, vehicle and time, with Riyadh ads we collected and trips to Qassim, Dammam and Jeddah. No sign-up.',
  h1: 'Tow truck in Riyadh: estimated price by distance and time',
  intro: (h) => `${h.cityLine('riyadh')}. Choose the distance across Riyadh, the truck and the vehicle, and see the fair price range before you call any driver.`,
  resume: (h) => {
    const s = h.est(15), l = h.est(40), n = h.est(15, 'flatbed', 'sedan', true);
    return `Riyadh has no official tow-truck tariff: the price is agreed with the driver. The ads we collected on ${h.date(h.P.retrieved_at)} put a short trip in town at ${h.m(100)} to ${h.m(150)}, and our estimate is built on that: a ${h.km(15)} tow on a standard flatbed for a small car in daytime usually costs ${h.range(s.low, s.high)}, and a ${h.km(40)} trip, common between the north and south of the city, rises to ${h.range(l.low, l.high)}. At night, count on about ${h.m(n.mid)} for the same short trip. These figures are estimates that help you judge a fair price before calling; they are not a quote from any company, and the binding price is the one you agree before the truck moves.`;
  },
  faqs: (h) => [
    { q: 'How much is a tow truck in Riyadh at night?', a: `We estimate a short tow in Riyadh after 10 pm at about ${h.m(h.est(15, 'flatbed', 'sedan', true).mid)} for a small car on a standard flatbed, roughly a quarter more than in daytime. Fewer drivers work at night, so prices rise. Ask for the full price, including driving out to you, before the driver sets off, and refuse a price announced after loading.` },
    { q: 'Does the price differ between north and south Riyadh?', a: `Not by district as such, but by the distance the truck covers. A trip from a northern district to a workshop in the south can exceed ${h.km(40)}, which puts it at about ${h.range(h.est(40).low, h.est(40).high)}, while a tow within the same district stays near ${h.m(h.est(15).mid)}. Enter the actual distance from the car to the workshop in the calculator.` },
    { q: 'How much is a tow from Riyadh to Qassim?', a: `We saw a Riyadh ad offering trips to Qassim, Hail, Al Majmaah and Az Zulfi for about ${h.m(500)}. Our estimate for Riyadh to Buraidah, about ${h.km(h.roadKm('riyadh', 'buraidah'))} of road, is ${h.range(h.rt('riyadh', 'buraidah').low, h.rt('riyadh', 'buraidah').high)} for a small car on a standard flatbed in daytime; a large vehicle or covered truck costs more.` },
    { q: 'Why don\'t Riyadh towing companies publish prices?', a: 'Most prefer to quote by phone once they know where you are and what you drive. In the YallaMotor directory, for example, Riyadh towing companies are listed with "price on request". That does not make the price a secret; it changes with distance and time, which is why we give you a range to compare any quote against.' },
  ],
  body: (h) => `<h2>What drives the tow-truck price in Riyadh</h2>
<p>Riyadh is a sprawling city, and the distance from one edge to the other is large, so distance moves the price more than anything else. Most ads in the ${h.src('opensooqRiyadhCat', 'winch and flatbed section of the OpenSooq classifieds site')} offer a short trip at about ${h.m(100)}, and one ad in the north of the city at ${h.m(150)}. That price usually covers the truck coming to you, loading the car and dropping it somewhere close. If the trip runs to a distant workshop or the other side of town, the driver adds for the distance; we estimate that at ${h.per100}.</p>
${h.cityTable('Estimated tow-truck price within Riyadh by distance')}
<h2>From Riyadh to other cities</h2>
<p>Riyadh is the starting point for most intercity tows: north to Qassim, east to Dammam and Al Ahsa, west to Jeddah and Makkah. The table works out the approximate road distance and price range for each destination. Distances come from the two cities' map positions plus a margin for the road, so they may differ by about ten per cent from your odometer.</p>
${h.routesFrom('riyadh')}
<h2>Prices we saw in Riyadh</h2>
<p>These are the prices behind the estimate, with the date we saw them and a link. Ads at one riyal or ten riyals are not real prices, so we left them out.</p>
${h.obsTable('riyadh')}
<h2>Before you call a tow truck in Riyadh</h2>
<p>Pin the car's exact location, the district or nearest ring-road exit, and where you want it taken. Ask the driver for the full price, whether it includes waiting and loading, and agree it before he moves. If your car is low or sporty, ask for a ${h.a('satha-hydraulic', 'hydraulic flatbed')}. Car transport and towing is a licensed activity regulated by the Transport General Authority, which has a unified number, 19929, for questions and complaints.</p>`,
});
