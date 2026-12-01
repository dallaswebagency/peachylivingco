/* Shared header, footer and small interactions */
const NAV = `
<div class="bar"><span>Free UK delivery over £70</span><span>Free click &amp; collect with Peachy Pickup</span><span>28-day returns</span></div>
<header class="hdr"><div class="wrap">
  <a class="logo" href="index.html"><img src="assets/logo.png" alt="Peachy Living Co"></a>
  <nav class="nav">
    <div><a href="collection.html">Clothing</a>
      <div class="drop">
        <a href="collection.html?c=dresses">Dresses &amp; Jumpsuits</a>
        <a href="collection.html?c=jackets">Jackets &amp; Jumpers</a>
        <a href="collection.html?c=tops">Tops &amp; Blouses</a>
        <a href="collection.html?c=skirts">Skirts &amp; Trousers</a>
        <a href="collection.html?c=sleep">Sleep &amp; Loungewear</a>
      </div></div>
    <a href="collection.html?c=accessories">Accessories</a>
    <a href="collection.html?c=jewellery">Jewellery</a>
    <a href="collection.html?c=homeware">Homeware</a>
    <a href="index.html#about">About us</a>
    <a href="index.html#events">Events</a>
    <a href="index.html#gift">Gift Cards</a>
  </nav>
  <div class="icons">
    <button aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
    <button aria-label="Account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg></button>
    <button aria-label="Bag"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg><span class="count" id="bagcount">0</span></button>
  </div>
  <button class="burger icons" aria-label="Open menu" id="burger"><svg viewBox="0 0 24 24" width="24" height="24" style="stroke:#fff;fill:none;stroke-width:1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div></header>`;

const DRAWER = `
<div class="drawer-bg" id="dbg"></div>
<aside class="drawer" id="drawer" aria-label="Menu">
  <div class="dh"><img src="assets/logo.png" alt="Peachy Living Co"><button class="x" id="dx" aria-label="Close menu">\u00D7</button></div>
  <nav>
    <small>Clothing</small>
    <a class="sub" href="collection.html?c=dresses">Dresses &amp; Jumpsuits</a>
    <a class="sub" href="collection.html?c=jackets">Jackets &amp; Jumpers</a>
    <a class="sub" href="collection.html?c=tops">Tops &amp; Blouses</a>
    <a class="sub" href="collection.html?c=skirts">Skirts &amp; Trousers</a>
    <a class="sub" href="collection.html?c=sleep">Sleep &amp; Loungewear</a>
    <small>Shop</small>
    <a href="collection.html?c=accessories">Accessories</a>
    <a href="collection.html?c=jewellery">Jewellery</a>
    <a href="collection.html?c=homeware">Homeware</a>
    <small>Peachy Living</small>
    <a href="index.html#about">About us</a>
    <a href="index.html#events">Events</a>
    <a href="index.html#gift">Gift Cards</a>
  </nav>
  <a class="btn btn-p dcta" href="collection.html">Shop all products</a>
</aside>`;

const FOOT = `
<footer><div class="wrap">
  <div class="fg">
    <div><img src="assets/logo.png" alt="Peachy Living Co"><p>A little more Peachy, every day. An independent lifestyle brand based in Shrewsbury.</p></div>
    <div><h4>Shop</h4><a href="collection.html?c=dresses">Dresses &amp; Jumpsuits</a><a href="collection.html?c=jackets">Jackets &amp; Jumpers</a><a href="collection.html?c=accessories">Accessories</a><a href="collection.html?c=jewellery">Jewellery</a><a href="collection.html?c=homeware">Homeware</a><a href="index.html#gift">Gift Cards</a></div>
    <div><h4>Peachy Living</h4><a href="index.html#about">About us</a><a href="index.html#events">Events</a><a href="https://peachylivingco.com/" target="_blank" rel="noopener">Facebook</a><a href="https://peachylivingco.com/" target="_blank" rel="noopener">Instagram</a></div>
    <div><h4>Policies</h4><a href="https://peachylivingco.com/policies/privacy-policy" target="_blank" rel="noopener">Privacy policy</a><a href="https://peachylivingco.com/policies/refund-policy" target="_blank" rel="noopener">Refund policy</a><a href="https://peachylivingco.com/policies/terms-of-service" target="_blank" rel="noopener">Terms of service</a><a href="https://peachylivingco.com/policies/shipping-policy" target="_blank" rel="noopener">Shipping policy</a></div>
  </div>
  <div class="pay"><span>American Express</span><span>Apple Pay</span><span>Diners Club</span><span>Discover</span><span>Google Pay</span><span>Klarna</span><span>Maestro</span><span>Mastercard</span><span>PayPal</span><span>Shop Pay</span><span>UnionPay</span><span>Visa</span></div>
  <div class="copy">© 2026 Peachy Living Co</div>${typeof SAMPLE !== 'undefined' && SAMPLE ? '<div class="copy">Design preview. Ratings and reviews shown are sample content.</div>' : ''}
</div></footer>
<div class="toast" id="toast"></div>`;

document.getElementById('site-header').innerHTML = NAV + DRAWER;
document.getElementById('site-footer').innerHTML = FOOT;

let bag = 0;
function addToBag(qty, msg) {
  bag += qty;
  document.getElementById('bagcount').textContent = bag;
  const t = document.getElementById('toast');
  t.textContent = msg || 'Added to your bag';
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2400);
}

const nf = document.getElementById('nform');
if (nf) nf.addEventListener('submit', e => {
  e.preventDefault();
  nf.style.display = 'none';
  document.getElementById('nok').style.display = 'block';
});

const openMenu = o => { document.body.classList.toggle('menu', o); };
document.getElementById('burger').onclick = () => openMenu(true);
document.getElementById('dx').onclick = () => openMenu(false);
document.getElementById('dbg').onclick = () => openMenu(false);
document.querySelectorAll('#drawer a').forEach(a => a.addEventListener('click', () => openMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') openMenu(false); });
