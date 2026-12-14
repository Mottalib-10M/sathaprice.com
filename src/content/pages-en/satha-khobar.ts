import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-khobar', slug: 'tow-truck-khobar', nav: 'Tow truck in Al Khobar', card: 'Tow-truck prices in Al Khobar and Dhahran, and moving luxury cars on a covered or hydraulic flatbed.',
  title: 'Tow truck Khobar price: short trips and luxury cars',
  description: 'How much is a tow truck in Al Khobar? Estimates by distance, time and truck type, with hydraulic and covered flatbed prices for low and luxury cars in town.',
  h1: 'Tow truck in Al Khobar: short trips and luxury cars',
  intro: (h) => `${h.cityLine('khobar')}. Al Khobar has many luxury and low cars. Choose the right truck type to see the difference in price.`,
  resume: (h) => {
    const s = h.est(15), hy = h.est(15, 'hydraulic'), cv = h.est(15, 'covered');
    return `Al Khobar is a fairly compact city, and most tows within it or to neighbouring Dammam and Dhahran are short, under twenty kilometres. On such trips the call-out and loading fee for coming out and loading is most of the price. We estimate an ${h.km(15)} tow on a standard flatbed for a small car in daytime at ${h.range(s.low, s.high)}. What sets Khobar apart is its cars: many are low or high-end, and these need a hydraulic flatbed, about ${h.m(hy.mid)} for the same trip, or a covered truck, about ${h.m(cv.mid)}. These are estimates built on advertised prices in the Eastern Province, not an official tariff, since the Kingdom has none; the binding price is agreed with the driver before loading.`;
  },
  faqs: (h) => [
    { q: 'When do I need a covered tow truck in Al Khobar?', a: `When the car is a luxury, classic or brand-new unregistered model and you want it kept away from dust, stones and prying eyes. Covered trucks are rare, so book one a day ahead if you can. We estimate them at about ${Math.round((h.P.truck.covered - 1) * 100)} per cent dearer than the standard flatbed price for the same distance.` },
    { q: 'How much is a tow from Al Khobar to Dammam?', a: `The distance between the two centres is about ${h.km(h.roadKm('khobar', 'dammam'))}, and we estimate ${h.range(h.rt('khobar', 'dammam').low, h.rt('khobar', 'dammam').high)} for a small car in daytime. Your actual trip may be shorter or longer depending on the district, so enter the real distance in the calculator rather than choosing the two cities.` },
    { q: 'Does a sports car need a hydraulic tow truck?', a: 'Usually, yes. A sports car sits low, and the ramp of a standard flatbed makes its front scrape the ramp or the ground on the way up. A hydraulic flatbed tilts its whole deck down close to the ground, so the car climbs at a shallow angle. The price difference is far smaller than the cost of a new front bumper.' },
  ],
  body: (h) => `<h2>Short trips: the call-out and loading fee is the price</h2>
<p>On a short trip it hardly matters whether the workshop is five or ten kilometres away, because the driver charges first for coming out, loading and unloading. That is why a short tow in Khobar costs about the same as one in Riyadh, even though distances in Riyadh are longer.</p>
${h.cityTable('Estimated tow-truck price in Al Khobar and Dhahran by distance')}
<h2>Tow truck price in Khobar for luxury and low cars</h2>
<p>The table above shows the daytime hydraulic price in its own column. We estimate covered trucks much higher, because there are few of them and the driver takes extra care with strapping and covering. Details on the ${h.a('satha-hydraulic', 'hydraulic and covered flatbed')} page.</p>
${h.routesFrom('khobar', 6, ['dammam'])}
<h2>Before you hand over the car</h2>
<p>Photograph the car from all four sides, and from below if you can, and ask the driver to strap the wheels rather than the body. Towing is licensed by the Transport General Authority, so if the car is damaged you can complain on 19929.</p>`,
});
