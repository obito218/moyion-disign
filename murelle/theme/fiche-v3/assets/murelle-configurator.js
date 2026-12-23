if (!customElements.get('murelle-configurator')) {
  /* Dimensions mémorisées pour la session (écrites par l'estimateur de l'accueil et par ce configurateur). */
  const MURELLE_DIMS_KEY = 'murelle:dimensions';
  const readDims = () => {
    try {
      const d = JSON.parse(sessionStorage.getItem(MURELLE_DIMS_KEY) || 'null');
      return d && Number.isInteger(d.largeur) && Number.isInteger(d.hauteur) ? d : null;
    } catch (err) { return null; }
  };
  const writeDims = (largeur, hauteur) => {
    if (!Number.isInteger(largeur) || !Number.isInteger(hauteur)) return;
    try {
      const prev = readDims() || {};
      if (prev.largeur === largeur && prev.hauteur === hauteur) return;
      sessionStorage.setItem(MURELLE_DIMS_KEY, JSON.stringify({ largeur, hauteur, date: Date.now() }));
    } catch (err) { /* stockage indisponible */ }
  };

  class MurelleConfigurator extends HTMLElement {
    connectedCallback() {
      this.prices = JSON.parse(this.querySelector('[data-prices]').textContent);
      const gammesEl = this.querySelector('[data-gammes]');
      this.gammes = gammesEl ? JSON.parse(gammesEl.textContent) : {};
      this.variant = this.dataset.variant;
      this.strip = parseFloat(this.dataset.strip) || 50;
      this.margin = parseFloat(this.dataset.margin) || 0;
      this.minBilled = parseInt(this.dataset.minBilled, 10) || 1;
      this.money = new Intl.NumberFormat(this.dataset.locale || 'fr', { style: 'currency', currency: this.dataset.currency || 'EUR' });
      this.num = new Intl.NumberFormat(this.dataset.locale || 'fr', { maximumFractionDigits: 2 });
      this.w = this.querySelector('[data-w]');
      this.h = this.querySelector('[data-h]');
      this.touched = new WeakSet();
      const params = new URLSearchParams(location.search);
      if (params.get('largeur')) this.w.value = params.get('largeur');
      if (params.get('hauteur')) this.h.value = params.get('hauteur');
      if (!params.get('largeur') && !params.get('hauteur') && !this.w.value && !this.h.value) {
        const stored = readDims();
        if (stored) {
          this.w.value = String(stored.largeur);
          this.h.value = String(stored.hauteur);
        }
      }
      if (this.w.value) this.touched.add(this.w);
      if (this.h.value) this.touched.add(this.h);
      this.onInput = () => this.update();
      this.onChange = (e) => { this.touched.add(e.target); this.update(); };
      [this.w, this.h].forEach((el) => {
        el.addEventListener('input', this.onInput);
        el.addEventListener('change', this.onChange);
      });
      this.onVariant = (e) => {
        const id = e.detail && e.detail.resource && e.detail.resource.id;
        if (id) this.variant = String(id);
        setTimeout(() => this.update(), 0);
      };
      document.addEventListener('variant:update', this.onVariant);
      /* Boutons de gamme : ils pilotent le sélecteur de variantes du thème (masqué sur la fiche). */
      this.onGamme = (e) => {
        const b = e.target.closest && e.target.closest('[data-gamme-proxy]');
        if (!b || b.getAttribute('aria-pressed') === 'true') return;
        const scope = this.closest('.shopify-section') || document;
        const input = scope.querySelector('variant-picker input[data-variant-id="' + b.dataset.variant + '"]');
        if (!input) return;
        b.classList.add('is-pending');
        input.click();
      };
      this.addEventListener('click', this.onGamme);
      this.update();
    }
    disconnectedCallback() {
      document.removeEventListener('variant:update', this.onVariant);
    }
    /* Montant sans « ,00 » : 360 € plutôt que 360,00 €. */
    fmt(value) {
      return this.money.format(value).replace(/[,.]00(?=\s|$)/, '');
    }
    update() {
      const W = parseFloat(this.w.value);
      const H = parseFloat(this.h.value);
      const inRange = (el) => parseFloat(el.value) >= parseFloat(el.min) && parseFloat(el.value) <= parseFloat(el.max);
      const valid = inRange(this.w) && inRange(this.h);
      const cents = this.prices[this.variant];
      const set = (sel, v) => { const el = this.querySelector(sel); if (el && el.textContent !== v) el.textContent = v; };
      if (cents != null) set('[data-o-rate]', this.money.format(cents / 100) + ' / m²');
      const gamme = this.gammes[this.variant];
      const pGamme = this.querySelector('[data-p-gamme]');
      if (gamme) {
        if (pGamme) pGamme.value = gamme;
        set('[data-o-gamme]', gamme);
      }
      this.querySelectorAll('[data-gamme-proxy]').forEach((b) => {
        const on = String(b.dataset.variant) === String(this.variant);
        if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', String(on));
        b.classList.remove('is-pending');
      });
      /* Exemple chiffré avant saisie : mêmes règles que le calcul réel. */
      if (cents != null) {
        const ew = parseFloat(this.dataset.exampleW) || 320;
        const eh = parseFloat(this.dataset.exampleH) || 250;
        const eq = Math.max(this.minBilled, Math.ceil((ew * eh) / 10000 - 1e-9));
        set('[data-o-example]', this.fmt((eq * cents) / 100));
      }
      /* Rappel des limites : tout de suite si la valeur dépasse le maximum, après la saisie si elle est trop petite. */
      const out = (el) => {
        if (el.value === '' || inRange(el)) return false;
        return parseFloat(el.value) > parseFloat(el.max) || this.touched.has(el);
      };
      const range = this.querySelector('[data-range]');
      if (range) range.hidden = !(out(this.w) || out(this.h));
      const pStrips = this.querySelector('[data-p-strips]');
      const pBilled = this.querySelector('[data-p-billed]');
      const round = this.querySelector('[data-o-round]');
      let qty = this.minBilled;
      this.classList.toggle('is-valid', valid);
      if (valid) {
        const strips = Math.ceil((W + this.margin) / this.strip);
        const area = (W * H) / 10000;
        qty = Math.max(this.minBilled, Math.ceil(area - 1e-9));
        set('[data-o-wall]', this.num.format(area) + ' m²');
        set('[data-o-billed]', qty + ' m²');
        set('[data-o-total]', cents != null ? this.fmt((qty * cents) / 100) : '—');
        if (round) round.hidden = Math.abs(area - qty) < 1e-9;
        pStrips.value = strips + ' × ' + this.strip + ' cm';
        pBilled.value = qty + ' m²';
        pStrips.disabled = false;
        pBilled.disabled = false;
        writeDims(W, H);
      } else {
        ['[data-o-wall]', '[data-o-billed]', '[data-o-total]'].forEach((s) => set(s, '—'));
        if (round) round.hidden = true;
        pStrips.disabled = true;
        pBilled.disabled = true;
      }
      const form = document.getElementById(this.dataset.formId);
      const q = form && form.querySelector('input[name="quantity"]');
      if (q) {
        q.max = '';
        q.value = String(qty);
        q.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }
  customElements.define('murelle-configurator', MurelleConfigurator);
}
