/* Product data taken from the live Peachy Living Co store (titles and prices as listed). */
const CATS = {
  dresses: 'Dresses & Jumpsuits',
  jackets: 'Jackets & Jumpers',
  tops: 'Tops & Blouses',
  skirts: 'Skirts & Trousers',
  sleep: 'Sleep & Loungewear',
  accessories: 'Accessories',
  jewellery: 'Jewellery',
  homeware: 'Homeware'
};

const PRODUCTS = [
  { id: 21, t: 'Animal / deer mesh maxi dress', p: 50, c: 'dresses', n: 3 },
  { id: 31, t: 'Satin halter neck tie back mini dress', p: 55, c: 'dresses', n: 2 },
  { id: 32, t: 'Black animal velvet contrast midi dress', p: 65, c: 'dresses', n: 2 },
  { id: 52, t: 'Tiered pink maxi dress', p: 50, c: 'dresses', n: 2 },
  { id: 11, t: 'Khaki floral satin co-ord set', p: 60, c: 'dresses', n: 2 },
  { id: 51, t: 'Frill detail strappy jumpsuit', p: 50, c: 'dresses', n: 2 },
  { id: 12, t: 'Gold lightweight bomber jacket', p: 45, c: 'jackets', n: 2 },
  { id: 45, t: 'Suedette leopard zip bomber jacket', p: 55, c: 'jackets', n: 2 },
  { id: 16, t: 'Floral bomber jacket', p: 45, c: 'jackets', n: 2 },
  { id: 33, t: 'Double breasted knitted jacket', p: 45, c: 'jackets', n: 1 },
  { id: 34, t: 'Classic V', p: 28, c: 'jackets', n: 2 },
  { id: 17, t: 'Capped sleeve top', p: 35, c: 'tops', n: 2 },
  { id: 18, t: 'Cowl neck top with gold button detail', p: 28, c: 'tops', n: 2 },
  { id: 19, t: 'Contrast lace trim skirt', p: 35, c: 'skirts', n: 2 },
  { id: 26, t: 'Long faux leather skirt, chocolate', p: 60, c: 'skirts', n: 2 },
  { id: 37, t: 'Satin slip skirt, various colours', p: 45, c: 'skirts', n: 2 },
  { id: 0, t: 'Cotton kimono dressing gown, yellow birds', p: 45, c: 'sleep', n: 2 },
  { id: 3, t: 'Fluffy leopard print socks, dusky pink', p: 10, c: 'sleep', n: 2 },
  { id: 13, t: 'Square floral printed scarf', p: 20, c: 'accessories', n: 2 },
  { id: 46, t: 'Blossom satin scarf', p: 20, c: 'accessories', n: 2 },
  { id: 14, t: 'Large capacity canvas shoulder tote', p: 40, c: 'accessories', n: 2 },
  { id: 15, t: 'Winged tote bag', p: 45, c: 'accessories', n: 2 },
  { id: 27, t: 'Classic stripe knitted tote bag', p: 18, c: 'accessories', n: 2 },
  { id: 2, t: 'Cosy animal print headband', p: 14, c: 'accessories', n: 1 },
  { id: 56, t: 'Celestial disc necklace', p: 20, c: 'jewellery', n: 1 },
  { id: 57, t: 'Celestial disk chunky necklace', p: 22, c: 'jewellery', n: 2 },
  { id: 64, t: 'Rosalie recycled cotton throw', p: 25, c: 'homeware', n: 2 },
  { id: 7, t: 'Mini whipped body butter', p: 6.5, c: 'homeware', n: 2 },
  { id: 10, t: '100% natural vegan Christmas soap bar', p: 8, c: 'homeware', n: 2 },
  { id: 77, t: 'Essential oils scented candle travel tin, 10cl', p: 12.5, c: 'homeware', n: 2 }
];

const byId = id => PRODUCTS.find(x => x.id === id);
const img = (id, k) => `assets/p${id}-${k || 1}.jpg`;
const money = n => '£' + (Number.isInteger(n) ? n + '.00' : n.toFixed(2));

/* Ratings: reviews are stored per product in the browser (demo). Real data would come from the store's review app. */
const RK = 'plc_reviews_v1';
const loadRev = () => { try { return JSON.parse(localStorage.getItem(RK) || '{}'); } catch (e) { return {}; } };
const saveRev = o => { try { localStorage.setItem(RK, JSON.stringify(o)); } catch (e) {} };

/* SAMPLE REVIEWS: placeholder content for the design preview only. Set SAMPLE = false to remove them all before launch. */
const SAMPLE = true;
const NAMES = ['Emma R.', 'Sophie T.', 'Hannah B.', 'Claire M.', 'Jess W.', 'Olivia P.', 'Lucy H.', 'Megan D.', 'Amy K.', 'Rachel S.', 'Katie L.', 'Becky J.'];
const DATES = ['30 Sep 2026', '12 Oct 2026', '24 Oct 2026', '7 Nov 2026', '19 Nov 2026', '28 Nov 2026'];
const POOL = {
  dresses: [['Gorgeous dress', 'So easy to wear and I have had lots of compliments.'], ['Perfect for occasions', 'Dressed it up with heels and it looked lovely.'], ['Really flattering', 'The shape sits nicely and it feels comfortable all day.'], ['Love it', 'Great quality for the price, would happily buy again.'], ['Pretty and versatile', 'Already worn it two different ways and I am so happy with it.'], ['Lovely colour', 'Even prettier in person. Arrived quickly and well packed.']],
  jackets: [['Great layer', 'Goes with everything in my wardrobe and feels really comfortable.'], ['Love the style', 'Smart enough for work and relaxed enough for weekends.'], ['Perfect fit', 'Looks lovely with jeans or a dress, so versatile.'], ['Great quality', 'Feels well made and I keep reaching for it.'], ['So cosy', 'Exactly what I was after for the cooler days.'], ['Lots of compliments', 'Everyone has asked where it is from.']],
  tops: [['Such a pretty top', 'Looks smart with trousers or a skirt and is really comfortable.'], ['Lovely detail', 'The little details make it feel special for an everyday top.'], ['Great fit', 'Sits nicely and does not need ironing every time.'], ['Wear it all the time', 'Dressed up or down, it works with so much.'], ['Really happy', 'Good quality and arrived quickly.'], ['Great value', 'Looks more expensive than it is.']],
  skirts: [['Beautiful skirt', 'Lovely movement and so comfortable to wear.'], ['Goes with everything', 'Dressed up with heels and down with trainers, both look great.'], ['Love it', 'The fit is lovely and I have worn it three times already.'], ['Great quality', 'Feels well made and looks lovely.'], ['Such a flattering shape', 'Sits really nicely and I have had lots of compliments.'], ['Very happy', 'Arrived quickly and exactly as pictured.']],
  sleep: [['So comfy', 'Feels lovely to wear around the house and makes a lovely gift.'], ['Gorgeous print', 'Even prettier in person and really cosy.'], ['Perfect gift', 'Bought it for my mum and she absolutely loves it.'], ['Lovely and soft', 'Exactly what I wanted for relaxing evenings.'], ['Great quality', 'Feels well made and looks lovely.'], ['Treat yourself', 'Such a nice little luxury for the price.']],
  accessories: [['Love it', 'Such a lovely finishing touch and it goes with so much.'], ['Great quality', 'Feels well made and looks just like the photos.'], ['Perfect gift', 'Bought as a present and it was a big hit.'], ['So useful', 'I use it every day and keep getting compliments.'], ['Pretty and practical', 'Does exactly what I wanted and looks lovely.'], ['Great value', 'Looks more expensive than it is.']],
  jewellery: [['Beautiful piece', 'Delicate and pretty, goes with everything I own.'], ['Lovely gift', 'Came beautifully presented and she loved it.'], ['Wear it daily', 'Looks great on its own or layered with other necklaces.'], ['Gorgeous', 'Even prettier in person and arrived quickly.'], ['Great quality', 'Feels well made and looks lovely.'], ['So pretty', 'Lots of compliments every time I wear it.']],
  homeware: [['Lovely', 'Makes the room feel cosy and looks great.'], ['Great gift', 'Bought it for a friend and she was delighted.'], ['Smells and looks lovely', 'A little treat that I will definitely buy again.'], ['Great quality', 'Feels well made and looks lovely.'], ['Perfect for the season', 'Such a thoughtful little present.'], ['Really happy', 'Arrived quickly and exactly as pictured.']]
};
const HAND = {
  21: [[5, 'Such a statement dress', 'The ruched front is so flattering. Wore it with heels for an evening out and had lots of compliments.', 'Emma R.'], [5, 'Dressed down with trainers', 'Love that it works with trainers for the weekend. Comfortable and looks really smart.', 'Sophie T.'], [4, 'Beautiful print', 'The mesh looks luxe and the print is gorgeous. Arrived quickly and well packed.', 'Hannah B.'], [5, 'Wear it all year', 'Great on its own in summer and with a jacket and boots in autumn.', 'Claire M.'], [5, 'Worth every penny', 'Feels special to wear and I have already worn it three times.', 'Jess W.']]
};
const _seed = {};
function seedFor(id) {
  if (!SAMPLE) return [];
  if (_seed[id]) return _seed[id];
  const p = byId(id); let out = [];
  if (HAND[id]) {
    out = HAND[id].map((h, i) => ({ s: h[0], t: h[1], x: h[2], n: h[3], d: DATES[i + 1], sample: 1 }));
  } else if (p) {
    const pool = POOL[p.c], n = 3 + (id % 4), pat = [5, 5, 4, 5, 4, 5];
    for (let i = 0; i < n; i++) {
      const q = pool[(id + i * 2) % pool.length];
      out.push({ s: pat[(id + i) % pat.length], t: q[0], x: q[1], n: NAMES[(id * 3 + i * 5) % NAMES.length], d: DATES[(i + (id % 2)) % DATES.length], sample: 1 });
    }
  }
  return (_seed[id] = out);
}
const revs = id => seedFor(id).concat(loadRev()[id] || []);
function stat(id) {
  const r = revs(id), n = r.length;
  return { n, avg: n ? r.reduce((a, x) => a + x.s, 0) / n : 0 };
}
const starsHtml = avg => `<span class="sr" aria-hidden="true">\u2605\u2605\u2605\u2605\u2605<b style="width:${(avg / 5 * 100).toFixed(0)}%">\u2605\u2605\u2605\u2605\u2605</b></span>`;
function ratingLine(id) {
  const s = stat(id);
  return s.n
    ? `<div class="rl" title="${s.avg.toFixed(1)} out of 5">${starsHtml(s.avg)}<span>${s.avg.toFixed(1)} (${s.n})</span></div>`
    : `<div class="rl none">${starsHtml(0)}<span>No reviews yet</span></div>`;
}

function card(p, showCat) {
  const second = p.n > 1 ? `<img class="b" src="${img(p.id, 2)}" alt="" loading="lazy">` : '';
  return `<a class="card" href="product.html" data-id="${p.id}">
    <div class="ph"><img class="a" src="${img(p.id, 1)}" alt="${p.t}" loading="lazy">${second}<span class="pill">View product</span></div>
    ${showCat ? `<div class="ct">${CATS[p.c]}</div>` : ''}
    <h3>${p.t}</h3>${ratingLine(p.id)}<div class="pr">${money(p.p)}</div></a>`;
}
