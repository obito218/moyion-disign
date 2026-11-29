// Test navigateur de la FAQ fiche produit « Vos questions, nos réponses » (sections/murelle-faq.liquid).
// Usage : THEME_ID=<id du thème à prévisualiser, vide = thème en ligne> node test.js [handle…]
const { chromium, devices } = require('playwright');
const THEME = process.env.THEME_ID ?? '210324259156';
const HANDLES = process.argv.slice(2).length ? process.argv.slice(2) : ['eden'];
const q = THEME ? `?preview_theme_id=${THEME}` : '';
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) fails++; };

async function accept(page) {
  const btn = page.locator('.shopify-pc__banner__btn-accept, button:has-text("Accepter")').first();
  if (await btn.count()) await btn.click().catch(() => {});
}
const state = (page) => page.evaluate(() => {
  const items = [...document.querySelectorAll('.m-faq--product details.m-faq__item')];
  return items.map((d) => d.open);
});

(async () => {
  const browser = await chromium.launch();
  for (const handle of HANDLES) {
    for (const mode of ['bureau', 'mobile']) {
      const ctx = await browser.newContext(mode === 'bureau' ? { viewport: { width: 1440, height: 900 } } : { ...devices['iPhone 13'] });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(`https://murelle.fr/products/${handle}${q}`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForTimeout(1500);
      await accept(page);
      console.log(`\n== ${handle} (${mode})`);
      const info = await page.evaluate(() => {
        const root = document.querySelector('.m-faq--product');
        if (!root) return null;
        const order = [...document.querySelectorAll('main > *, main .shopify-section')].map((s) => s.id || s.className);
        const main = document.querySelector('[id*="__main"]');
        const rec = document.querySelector('product-recommendations, [id*="product_recommendations"]');
        const r = root.getBoundingClientRect();
        const pos = (el) => el ? el.getBoundingClientRect().top + scrollY : null;
        return {
          title: root.querySelector('.m-faq__title')?.textContent.trim(),
          text: root.querySelector('.m-faq__text')?.textContent.trim(),
          groups: [...root.querySelectorAll('.m-faq__group')].map((g) => g.textContent.trim()),
          questions: root.querySelectorAll('details.m-faq__item').length,
          openAtLoad: [...root.querySelectorAll('details.m-faq__item')].filter((d) => d.open).length,
          afterMain: main ? pos(root) > pos(main) : null,
          beforeRec: rec ? pos(root) < pos(rec) : null,
          bg: getComputedStyle(root).backgroundColor, bodyBg: getComputedStyle(document.body).backgroundColor,
          color: getComputedStyle(root.querySelector('.m-faq__item summary')).color,
          qFont: getComputedStyle(root.querySelector('.m-faq__item summary')).fontFamily,
          titleSize: parseFloat(getComputedStyle(root.querySelector('.m-faq__title')).fontSize),
          scrollW: document.documentElement.scrollWidth, vw: innerWidth,
          links: [...root.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
          script: !!document.querySelector('script[src*="murelle-faq.js"]'),
        };
      });
      ok(!!info, 'section FAQ présente sur la fiche produit');
      if (!info) { await ctx.close(); continue; }
      ok(info.title === 'Vos questions, nos réponses', `titre « ${info.title} »`);
      ok(info.text === "Tout ce qu'il faut savoir avant de donner une nouvelle dimension à vos murs.", 'sous-titre');
      ok(info.groups.join('|') === 'Dimensions et personnalisation|Nos finitions|Pose|Livraison et commande|Retours et service client', '5 catégories dans l\'ordre');
      ok(info.questions === 14, `${info.questions} questions`);
      ok(info.openAtLoad === 0, 'aucune question ouverte au chargement');
      ok(info.afterMain !== false && info.beforeRec !== false, 'placée sous la zone produit, avant « Autres motifs »');
      ok(info.scrollW <= info.vw, `pas de défilement horizontal (${info.scrollW}/${info.vw})`);
      ok(/Playfair/i.test(info.qFont), 'questions en Playfair (typographie du site)');
      ok(info.titleSize <= 40, `titre compact (${info.titleSize}px)`);
      ok(info.script, 'script murelle-faq.js chargé');
      // Accordéon
      const sum = (i) => page.locator('.m-faq--product details.m-faq__item > summary').nth(i);
      await sum(0).scrollIntoViewIfNeeded();
      await sum(0).click();
      await page.waitForTimeout(450);
      let s = await state(page);
      const h0 = await page.locator('.m-faq--product details.m-faq__item').nth(0).locator('.m-faq__answer').evaluate((a) => a.getBoundingClientRect().height);
      ok(s[0] && s.filter(Boolean).length === 1 && h0 > 20, `1re question ouverte (réponse ${Math.round(h0)} px)`);
      await sum(1).click();
      await page.waitForTimeout(450);
      s = await state(page);
      ok(s[1] && !s[0] && s.filter(Boolean).length === 1, 'une seule question ouverte à la fois');
      await sum(1).click();
      await page.waitForTimeout(450);
      s = await state(page);
      ok(s.filter(Boolean).length === 0, 'refermer la question ouverte');
      // Clavier
      await sum(2).focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(450);
      s = await state(page);
      ok(s[2], 'ouverture au clavier (Entrée)');
      await page.keyboard.press(' ');
      await page.waitForTimeout(450);
      s = await state(page);
      ok(!s[2], 'fermeture au clavier (Espace)');
      // Animation en cours : la hauteur évolue
      await sum(4).click();
      const mid = await page.locator('.m-faq--product details.m-faq__item').nth(4).locator('.m-faq__answer').evaluate((a) => a.getBoundingClientRect().height);
      await page.waitForTimeout(450);
      const end = await page.locator('.m-faq--product details.m-faq__item').nth(4).locator('.m-faq__answer').evaluate((a) => a.getBoundingClientRect().height);
      ok(end > 20 && mid <= end, `ouverture douce (${Math.round(mid)} → ${Math.round(end)} px)`);
      // Délai : pas de délai inventé
      await sum(8).click();
      await page.waitForTimeout(450);
      const delay = await page.locator('.m-faq--product details.m-faq__item').nth(8).locator('.m-faq__answer').innerText();
      ok(/page Contact/.test(delay) && !/\d+\s*(jours|semaines)/i.test(delay), 'délai : aucun délai chiffré, renvoi vers le contact');
      // Retours : lien vers les conditions
      await sum(10).click();
      await page.waitForTimeout(450);
      const ret = await page.locator('.m-faq--product details.m-faq__item').nth(10).locator('.m-faq__more a').first();
      const retHref = await ret.getAttribute('href').catch(() => null);
      ok(!!retHref && /\/(policies\/refund-policy|pages\/faq)/.test(retHref), `retours : lien vers ${retHref}`);
      // Guide de mesure : ouvre l'aide du configurateur
      await sum(0).click();
      await page.waitForTimeout(450);
      const btn = page.locator('.m-faq--product [data-m-faq-measure]');
      ok(await btn.isVisible(), 'bouton « Ouvrir le guide de mesure » visible');
      await btn.click();
      await page.waitForTimeout(1200);
      const help = await page.evaluate(() => { const h = document.querySelector('details.m-config__help'); const r = h.getBoundingClientRect(); return { open: h.open, inView: r.top >= 0 && r.top < innerHeight }; });
      ok(help.open && help.inView, 'aide « Comment mesurer mon mur ? » ouverte et visible');
      // Liens valides
      for (const href of [...new Set(info.links)].filter((h) => h.startsWith('/'))) {
        const status = await page.evaluate((h) => fetch(h, { redirect: 'follow' }).then((r) => r.status).catch(() => 0), href);
        ok(status === 200, `lien ${href} → ${status}`);
      }
      // Configurateur intact
      await page.evaluate(() => scrollTo(0, 0));
      const w = page.locator('input[id^="MConfigW-"]').first(), hgt = page.locator('input[id^="MConfigH-"]').first();
      await w.fill('320'); await hgt.fill('250');
      await w.dispatchEvent('input'); await hgt.dispatchEvent('input');
      await page.waitForTimeout(500);
      const total = await page.evaluate(() => document.querySelector('murelle-configurator')?.innerText || '');
      ok(/360/.test(total), 'configurateur : 320 × 250 → 360 € (inchangé)');
      ok(errors.length === 0, `aucune erreur JavaScript${errors.length ? ' : ' + errors.join(' | ') : ''}`);
      await ctx.close();
    }
  }
  // Accueil : FAQ inchangée
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`https://murelle.fr/${q}`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(1200);
  console.log('\n== accueil');
  const home = await page.evaluate(() => {
    const root = document.querySelector('.m-faq');
    return root && { product: root.classList.contains('m-faq--product'), data: root.hasAttribute('data-m-faq'), named: [...root.querySelectorAll('details')].some((d) => d.hasAttribute('name')), n: root.querySelectorAll('details').length, script: !!document.querySelector('script[src*="murelle-faq.js"]') };
  });
  ok(home && !home.product && !home.data && !home.named && !home.script, `FAQ de l'accueil inchangée (${home && home.n} questions, comportement d'origine)`);
  await ctx.close();
  await browser.close();
  console.log(`\n${fails} échec(s)`);
  process.exit(fails ? 1 : 0);
})();
