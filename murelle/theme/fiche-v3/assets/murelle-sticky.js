/* Barre fixe et bouton d'achat MURELLE.
   Barre fixe : prix au m² + « Calculer mon prix » tant que les dimensions manquent,
   puis surface facturée + « Ajouter au panier · total ».
   Bouton d'achat de la fiche : le total est ajouté au libellé dès que les dimensions sont saisies.
   Se réapplique si le thème redessine la barre ou les boutons. */
(() => {
  const root = document.querySelector('sticky-add-to-cart');
  const cfg = document.querySelector('.m-config');
  if (!root || !cfg) return;
  const q = (s) => cfg.querySelector(s);
  const txt = (s) => ((q(s) || {}).textContent || '').trim();
  const ready = () => /\d/.test(txt('[data-o-total]'));
  const mainButton = () => document.querySelector('.product-form-buttons .add-to-cart-button');
  let last = '';
  /* Bouton d'achat de la fiche : « Ajouter au panier · 360 € ». */
  const updateMain = (ok, total) => {
    const btn = mainButton();
    const content = btn && btn.querySelector('.add-to-cart-text__content');
    if (!content) return;
    let price = content.querySelector('.m-atc__price');
    if (!price) {
      price = document.createElement('span');
      price.className = 'm-atc__price';
      content.appendChild(price);
    }
    const value = ok ? ' · ' + total : '';
    if (price.textContent !== value) price.textContent = value;
  };
  const update = () => {
    const ok = ready();
    const total = txt('[data-o-total]');
    updateMain(ok, total);
    const bar = root.querySelector('.sticky-add-to-cart__bar');
    const info = root.querySelector('.sticky-add-to-cart__info');
    const btn = root.querySelector('.sticky-add-to-cart__button');
    const wrap = btn && btn.querySelector('.add-to-cart-text');
    if (!bar || !info || !btn || !wrap) return;
    if (!bar.classList.contains('m-sticky')) { bar.classList.add('m-sticky'); last = ''; }
    let sub = info.querySelector('.m-sticky__sub');
    if (!sub) { sub = document.createElement('div'); sub.className = 'm-sticky__sub'; info.appendChild(sub); last = ''; }
    let label = wrap.querySelector('.m-sticky__label');
    if (!label) { label = document.createElement('span'); label.className = 'm-sticky__label'; wrap.appendChild(label); last = ''; }
    const billed = txt('[data-o-billed]');
    const gamme = txt('[data-o-gamme]');
    const rate = txt('[data-o-rate]').replace(/[,.]00(?=\s)/, '').replace(/\s*\/\s*m²$/, '');
    const key = [ok, total, billed, rate, gamme].join('|');
    if (key === last) return;
    last = key;
    bar.classList.toggle('m-sticky--ready', ok);
    if (ok) {
      sub.replaceChildren(/\d/.test(billed) ? billed + (gamme ? ' · ' + gamme : '') : '');
    } else {
      const b = document.createElement('b');
      b.textContent = rate;
      sub.replaceChildren(b, ' / m²');
    }
    label.textContent = ok ? 'Ajouter au panier · ' + total : 'Calculer mon prix';
    btn.setAttribute('aria-label', ok ? 'Ajouter au panier, ' + total : 'Calculer mon prix : saisir les dimensions du mur');
  };
  const opts = { subtree: true, childList: true, characterData: true };
  new MutationObserver(update).observe(cfg, opts);
  new MutationObserver(update).observe(root, { subtree: true, childList: true });
  const buy = document.querySelector('.buy-buttons-block');
  if (buy) new MutationObserver(update).observe(buy, { subtree: true, childList: true });
  update();
  window.addEventListener('click', (e) => {
    if (!e.target.closest || !e.target.closest('.sticky-add-to-cart__button') || ready()) return;
    e.stopPropagation();
    e.preventDefault();
    const input = cfg.querySelector('input[inputmode]');
    if (!input) return;
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => input.focus({ preventScroll: true }), 450);
  }, true);
  // Mobile : barre visible dès l'arrivée sur la fiche, tant que le bouton d'achat de la fiche est plus bas que l'écran.
  // Au-delà, le comportement du thème reprend (barre affichée une fois le bouton principal dépassé).
  const mq = window.matchMedia('(max-width: 749px)');
  let mine = false;
  let raf = 0;
  const early = () => {
    raf = 0;
    const bar = root.querySelector('.sticky-add-to-cart__bar');
    const main = mainButton();
    if (!bar || !main) return;
    const want = mq.matches && main.getBoundingClientRect().top > window.innerHeight - 24;
    if (want && bar.getAttribute('data-stuck') !== 'true') {
      bar.setAttribute('data-stuck', 'true');
      mine = true;
    } else if (!want && mine) {
      mine = false;
      const bb = document.querySelector('.buy-buttons-block');
      const r = bb && bb.getBoundingClientRect();
      if (!r || r.top >= 0) bar.setAttribute('data-stuck', 'false');
    }
  };
  const tick = () => { if (!raf) raf = requestAnimationFrame(early); };
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', tick);
  early();
})();
