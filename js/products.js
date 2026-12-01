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

function card(p, showCat) {
  const second = p.n > 1 ? `<img class="b" src="${img(p.id, 2)}" alt="" loading="lazy">` : '';
  return `<a class="card" href="product.html" data-id="${p.id}">
    <div class="ph"><img class="a" src="${img(p.id, 1)}" alt="${p.t}" loading="lazy">${second}<span class="pill">View product</span></div>
    ${showCat ? `<div class="ct">${CATS[p.c]}</div>` : ''}
    <h3>${p.t}</h3><div class="pr">${money(p.p)}</div></a>`;
}
