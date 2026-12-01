// Test des descriptions éditoriales (.m-desc) sur toutes les fiches en ligne.
// Usage : NODE_PATH=$(npm root -g) node test.js [handle…]   (sans argument : les 13 motifs actifs)
const { chromium, devices } = require('playwright');
const ACTIFS = ['elegance-botanique','ondes-noires','ondes-terracotta','ondes-sauge','brume-dautrefois','jardin-des-brumes','jungle-nocturne','lecho-des-forets','elegance-des-brumes','clairiere-dautomne','lecho-des-bois','eden','composition'];
const HANDLES = process.argv.slice(2).length ? process.argv.slice(2) : ACTIFS;
const SHOTS = process.env.SHOTS || '';
let fails = 0; const res = [];
const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } return c; };
(async () => {
  const b = await chromium.launch();
  for (const dev of ['ordinateur', 'mobile']) {
    const ctx = await b.newContext(dev === 'mobile' ? { ...devices['iPhone 13'] } : { viewport: { width: 1440, height: 900 } });
    for (const h of HANDLES) {
      const p = await ctx.newPage();
      const errs = []; p.on('pageerror', e => errs.push(e.message));
      const r = await p.goto(`https://murelle.fr/products/${h}?t=${Date.now()}`, { waitUntil: 'load', timeout: 90000 });
      await p.waitForTimeout(1200);
      const btn = p.locator('.shopify-pc__banner__btn-accept, button:has-text("Accepter")').first();
      if (await btn.count()) await btn.click().catch(() => {});
      const i = await p.evaluate(() => {
        const box = document.querySelector('rte-formatter[class*="text_aEtTtq"]');
        const d = box && box.querySelector('.m-desc');
        const t = d && d.querySelector('.m-desc__title');
        return {
          desc: !!d,
          titres: d ? d.querySelectorAll('h2.m-desc__title').length : 0,
          details: d ? d.querySelectorAll('.m-desc__details > li').length : 0,
          pieces: d ? [...d.querySelectorAll('.m-desc__rooms li')].map(x => x.textContent.trim()) : [],
          signature: d ? (d.querySelector('.m-desc__signature') || {}).textContent : '',
          styleTitre: t ? getComputedStyle(t).fontSize : null,
          puces: d ? getComputedStyle(d.querySelector('.m-desc__rooms')).listStyleType : null,
          liens: d ? [...d.querySelectorAll('a[href]')].map(a => a.getAttribute('href')) : [],
          h1: document.querySelectorAll('h1').length,
          ajout: !!document.querySelector('button[name="add"], [type="submit"][name="add"], .product-form__submit, add-to-cart-component button'),
          faq: !!document.querySelector('.m-faq--product'),
          scrollW: document.documentElement.scrollWidth, vw: innerWidth,
        };
      });
      const tag = `${h} (${dev})`;
      ok(r && r.status() === 200, `${tag} : page ${r && r.status()}`);
      ok(i.desc && i.titres === 2 && i.details === 3 && i.pieces.length >= 2 && i.signature, `${tag} : structure ${JSON.stringify({ d: i.desc, t: i.titres, det: i.details, p: i.pieces.length })}`);
      ok(i.h1 === 1, `${tag} : ${i.h1} H1`);
      ok(i.ajout, `${tag} : bouton d'ajout au panier absent`);
      ok(i.faq, `${tag} : FAQ absente`);
      ok(i.scrollW <= i.vw, `${tag} : défilement horizontal ${i.scrollW}/${i.vw}`);
      for (const href of i.liens) {
        const s = await p.evaluate((u) => fetch(u, { redirect: 'follow' }).then(x => x.status).catch(() => 0), href);
        ok(s === 200, `${tag} : lien ${href} → ${s}`);
      }
      if (dev === 'ordinateur') {
        const w = p.locator('input[id^="MConfigW-"]').first(), hh = p.locator('input[id^="MConfigH-"]').first();
        await w.fill('320'); await hh.fill('250'); await w.dispatchEvent('input'); await hh.dispatchEvent('input');
        await p.waitForTimeout(500);
        const tot = await p.evaluate(() => (document.querySelector('[data-o-total]') || {}).textContent || '');
        ok(/360/.test(tot), `${tag} : configurateur 320 × 250 → « ${tot.trim()} » (attendu 360 €)`);
      }
      const realErr = errs.filter(e => !/ViewTransition/.test(e));
      ok(realErr.length === 0, `${tag} : erreurs JS ${realErr.slice(0, 2).join(' | ')}`);
      res.push(`${dev.padEnd(10)} ${h.padEnd(20)} style=${i.styleTitre === '30px' || i.styleTitre === '26px' ? 'oui' : 'non (' + i.styleTitre + ')'} pièces=${i.pieces.join('/')}`);
      if (SHOTS.split(',').includes(h)) {
        const top = await p.evaluate(() => document.querySelector('.m-desc').getBoundingClientRect().top + scrollY);
        await p.evaluate((y) => scrollTo(0, y - 100), top); await p.waitForTimeout(400);
        await p.screenshot({ path: `${process.env.OUT || '.'}/enligne_${h}_${dev}.png` });
      }
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
  console.log(res.join('\n'));
  console.log(`\n${HANDLES.length} fiches × 2 appareils, ${fails} échec(s)`);
})();
