import { definePageEn } from '../../lib/guide-types';
export default definePageEn({
  id: 'satha-hydraulic', slug: 'hydraulic-tow-truck', nav: 'Hydraulic and covered tow trucks', card: 'Standard, hydraulic and covered flatbeds compared: when you need each, and how much more each costs.',
  title: 'Hydraulic tow truck price: vs standard and covered flatbed',
  description: 'Hydraulic, standard or covered tow truck? When your car needs each, how much more it costs by distance, and a calculator that compares all three types.',
  h1: 'Hydraulic tow truck price: when you need one, and covered trucks',
  intro: 'Hydraulic tow truck price first: the calculator is set to a hydraulic flatbed. Change the type to see the difference with standard and covered trucks.',
  resume: (h) => {
    const f = h.est(15), y = h.est(15, 'hydraulic'), c = h.est(15, 'covered');
    return `A hydraulic flatbed tilts its whole deck with a hydraulic ram until it nearly touches the ground, so the car rolls on at a shallow angle without scraping its front. It is the right choice for low and sports cars, and for cars whose front was damaged in an accident. ${h.hydLine().slice(0, -1)}: a ${h.km(15)} tow for a small car in daytime comes to about ${h.m(f.mid)} on a standard truck and about ${h.m(y.mid)} on a hydraulic one. A covered flatbed is an enclosed box that protects luxury and classic cars; there are few of them, and we estimate the same trip at about ${h.m(c.mid)}. These factors are our estimates, not official figures, since towing has no official tariff. Ask the driver about his truck before he sets off.`;
  },
  faqs: (h) => [
    { q: 'How do I know if my car needs a hydraulic tow truck?', a: 'If the gap between the front of the car and the ground is less than about a hand span, if it has a low front splitter, or if the front is damaged, ask for a hydraulic flatbed. The same goes for a car whose wheels will not turn, because the tilted deck makes winching easier. Ordinary cars and SUVs usually manage with a standard flatbed.' },
    { q: 'Is a covered tow truck worth the extra cost?', a: `For a luxury, classic or brand-new undelivered car, usually yes: it protects the car from stones, dust and rain, and from prying eyes on long trips. The difference is large on our estimate, about ${Math.round((h.P.truck.covered - 1) * 100)} per cent dearer than the standard price, but still less than a respray or a new windscreen.` },
    { q: 'What is the difference between a flatbed and a wheel-lift tow truck?', a: 'A flatbed carries the whole car on its deck; a wheel-lift raises one end and tows the car on two wheels. The wheel-lift is sometimes cheaper, but over long distances it can harm the transmission of automatics and permanent four-wheel-drive cars. When in doubt, ask for a flatbed that carries the whole car.' },
  ],
  body: (h) => {
    const rows = [5, 20, 50, 100, 400].map((k) => [h.km(k), h.fmt(h.est(k)), h.fmt(h.est(k, 'hydraulic')), h.fmt(h.est(k, 'covered'))]);
    return `<h2>The three types side by side</h2>
<p>The table compares the fair price of the three types over distances from a short trip to an intercity tow, for a small car in daytime.</p>
${h.tab(['Distance', 'Standard flatbed', 'Hydraulic flatbed', 'Covered flatbed'], rows, 'Estimated fair price by truck type')}
<h2>Standard flatbed</h2>
<p>A truck with a fixed or sliding flat deck; the car is winched up onto it over two ramps. These are the most numerous, so they arrive faster and cost less. They suit most sedans, SUVs and pickups.</p>
<h2>Hydraulic tow truck price and use</h2>
<p>The deck slides back and tilts until its end touches the ground, so the climb angle is small.</p>
<details class="lire-plus"><summary>Read more ▾</summary><p>There are fewer of them, and you may wait longer for one. Towing equipment, including lifting and strapping systems, is covered by the ${h.src('sasoTR', 'SASO technical regulation')}.</p></details>
<h2>Covered flatbed</h2>
<p>An enclosed box, sometimes with a lifting platform, used for luxury and classic cars and showroom vehicles.</p>
<details class="lire-plus"><summary>Read more ▾</summary><p>They are very rare outside Riyadh, Jeddah and Dammam and usually booked ahead. Towing firms in directories such as ${h.src('yallamotor', 'YallaMotor')} do not list prices, so ask for a written quote.</p></details>
<h2>How to check the truck type</h2>
<p>Ask the driver for a photo of the truck before he sets off, or ask him straight out whether the whole deck tilts.</p>
<details class="lire-plus"><summary>Read more ▾</summary><p>If he turns up with a standard flatbed after agreeing to a hydraulic one, you can refuse. To compare by city, see ${h.a('satha-khobar', 'tow truck in Al Khobar')}, where demand for luxury cars is high.</p></details>`;
  },
});
