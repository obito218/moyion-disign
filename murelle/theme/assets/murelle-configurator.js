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
      this.onInput = () => this.update();
      this.w.addEventListener('input', this.onInput);
      this.h.addEventListener('input', this.onInput);
      this.onVariant = (e) => {
        const id = e.detail && e.detail.resource && e.detail.resource.id;
        if (id) this.variant = String(id);
        setTimeout(() => this.update(), 0);
      };
      document.addEventListener('variant:update', this.onVariant);
      this.update();
    }
    disconnectedCallback() {
      document.removeEventListener('variant:update', this.onVariant);
    }
    update() {
      const W = parseFloat(this.w.value);
      const H = parseFloat(this.h.value);
      const valid = W >= parseFloat(this.w.min) && W <= parseFloat(this.w.max) && H >= parseFloat(this.h.min) && H <= parseFloat(this.h.max);
      const cents = this.prices[this.variant];
      const set = (sel, v) => { const el = this.querySelector(sel); if (el) el.textContent = v; };
      if (cents != null) set('[data-o-rate]', this.money.format(cents / 100) + ' / m²');
      const gamme = this.gammes[this.variant];
      const pGamme = this.querySelector('[data-p-gamme]');
      if (gamme) {
        if (pGamme) pGamme.value = gamme;
        const oGamme = this.querySelector('[data-o-gamme]');
        if (oGamme) oGamme.textContent = gamme;
      }
      const pStrips = this.querySelector('[data-p-strips]');
      const pBilled = this.querySelector('[data-p-billed]');
      let qty = this.minBilled;
      this.classList.toggle('is-valid', valid);
      if (valid) {
        const strips = Math.ceil((W + this.margin) / this.strip);
        qty = Math.max(this.minBilled, Math.ceil((W * H) / 10000 - 1e-9));
        set('[data-o-strips]', strips + ' × ' + this.strip + ' cm');
        set('[data-o-wall]', this.num.format((W * H) / 10000) + ' m²');
        set('[data-o-billed]', qty + ' m²');
        set('[data-o-total]', cents != null ? this.money.format((qty * cents) / 100) : '—');
        pStrips.value = strips + ' × ' + this.strip + ' cm';
        pBilled.value = qty + ' m²';
        pStrips.disabled = false;
        pBilled.disabled = false;
        this.drawPlan(W, H, strips);
        writeDims(W, H);
      } else {
        ['[data-o-strips]', '[data-o-wall]', '[data-o-billed]', '[data-o-total]'].forEach((s) => set(s, '—'));
        pStrips.disabled = true;
        pBilled.disabled = true;
        this.drawPlan(320, 250, Math.ceil((320 + this.margin) / this.strip), true);
      }
      const scope = this.closest('.shopify-section') || document;
      const cardLabel = this.dataset.labelCardTotal ? this.dataset.labelCardTotal + ' : ' : '';
      scope.querySelectorAll('[data-gamme-total]').forEach((el) => {
        const c = this.prices[el.dataset.variant];
        el.textContent = valid && c != null ? cardLabel + this.money.format((qty * c) / 100) : '';
      });
      const form = document.getElementById(this.dataset.formId);
      const q = form && form.querySelector('input[name="quantity"]');
      if (q) {
        q.max = '';
        q.value = String(qty);
        q.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    /* Schéma coté du mur (viewBox 360 × 168) : mur à l'échelle, lés en pointillés,
       cotes horizontale et verticale à l'architecte (traits d'attache, tirets obliques). */
    drawPlan(W, H, strips, ghost) {
      const g = this.querySelector('[data-plan-wall]');
      if (!g) return;
      const L = 46, R = 30, T = 12, B = 44, VW = 360, VH = 168;
      const maxW = VW - L - R, maxH = VH - T - B;
      const s = Math.min(maxW / W, maxH / H);
      const w = W * s, h = H * s;
      const x = L + (maxW - w) / 2, y = T + (maxH - h) / 2;
      const stripPx = this.strip * s;
      let lines = '';
      for (let i = 1; i < strips; i++) {
        const lx = x + i * stripPx;
        if (lx < x + w - 0.5) lines += `<line class="m-plan__strip" x1="${lx}" y1="${y}" x2="${lx}" y2="${y + h}"/>`;
      }
      const dy = y + h + 16;
      const dx = x - 16;
      const slash = (cx, cy) => `<line class="m-plan__tick" x1="${cx - 4}" y1="${cy + 4}" x2="${cx + 4}" y2="${cy - 4}"/>`;
      const line = (cls, x1, y1, x2, y2) => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      const cy = y + h / 2;
      g.innerHTML = `
        <g class="m-plan${ghost ? ' is-ghost' : ''}">
          <rect class="m-plan__wall" x="${x}" y="${y}" width="${w}" height="${h}"/>
          ${lines}
          ${line('m-plan__ext', x, y + h + 4, x, dy + 5)}${line('m-plan__ext', x + w, y + h + 4, x + w, dy + 5)}
          ${line('m-plan__dim', x, dy, x + w, dy)}${slash(x, dy)}${slash(x + w, dy)}
          <text class="m-plan__label" x="${x + w / 2}" y="${dy + 19}" text-anchor="middle">${this.num.format(W)} cm</text>
          ${line('m-plan__ext', x - 4, y, dx - 5, y)}${line('m-plan__ext', x - 4, y + h, dx - 5, y + h)}
          ${line('m-plan__dim', dx, y, dx, y + h)}${slash(dx, y)}${slash(dx, y + h)}
          <text class="m-plan__label" x="${dx - 9}" y="${cy}" text-anchor="middle" transform="rotate(-90 ${dx - 9} ${cy})">${this.num.format(H)} cm</text>
        </g>`;
    }
  }
  customElements.define('murelle-configurator', MurelleConfigurator);
}
