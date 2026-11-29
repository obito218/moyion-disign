const { chromium, devices } = require('playwright');
const THEME = process.env.THEME_ID ?? '210267930964'; // thème à prévisualiser (vide = thème en ligne)
const HANDLES = process.argv.slice(2);
const S = require('os').tmpdir() + '/';
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) fails++; };

(async () => {
  const browser = await chromium.launch();
  for (const handle of HANDLES) {
    const url = `https://murelle.fr/products/${handle}` + (THEME ? `?preview_theme_id=${THEME}` : '');
    // ---------- Bureau ----------
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load', timeout: 90000 }); await page.waitForTimeout(1500);
    console.log(`\n== ${handle} (bureau)`);
    const g = await page.evaluate(() => {
      const mg = document.querySelector('media-gallery.media-gallery--murelle');
      if (!mg) return null;
      const lis = [...mg.querySelectorAll('.media-gallery__grid > li')];
      const slides = [...mg.querySelectorAll('slideshow-slide')];
      const dlg = [...mg.querySelectorAll('.dialog-zoomed-gallery > li')];
      const id = (el) => el.querySelector('[data-media-id]')?.getAttribute('data-media-id');
      return {
        tiles: lis.map((li) => { const r = li.getBoundingClientRect(); const img = li.querySelector('img'); const ir = img.getBoundingClientRect();
          return { x: r.x, y: r.y, w: r.width, h: r.height, flat: li.classList.contains('m-gallery__flat'), id: id(li), fit: getComputedStyle(img).objectFit, iw: ir.width, ih: ir.height, loaded: img.complete && img.naturalWidth > 0 }; }),
        slideIds: slides.map(id), dlgIds: dlg.map(id),
        label: mg.querySelector('.m-gallery__flat .m-gallery__label')?.textContent,
      };
    });
    ok(!!g, 'galerie éditoriale présente');
    if (!g) { await ctx.close(); continue; }
    const t = g.tiles;
    ok(t.length === 5, `${t.length} images dans la grille`);
    ok(Math.abs(t[0].w - (t[1].w * 2 + (t[2].x - (t[1].x + t[1].w)))) < 2, `grande image pleine largeur (${t[0].w.toFixed(0)} px)`);
    ok(t.every((x) => Math.abs(x.w / x.h - 1.5) < 0.02), 'toutes les cases au format 3:2 : ' + t.map((x) => (x.w / x.h).toFixed(2)).join(' '));
    ok(Math.abs(t[1].y - t[2].y) < 1 && Math.abs(t[3].y - t[4].y) < 1, 'images secondaires alignées par paires');
    let overlap = false;
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
      const a = t[i], b = t[j];
      if (a.x < b.x + b.w - 0.5 && b.x < a.x + a.w - 0.5 && a.y < b.y + b.h - 0.5 && b.y < a.y + a.h - 0.5) overlap = true;
    }
    ok(!overlap, 'aucun chevauchement');
    const gap = t[1].y - (t[0].y + t[0].h);
    ok(gap >= 2 && gap <= 8, `séparation fine (${gap.toFixed(1)} px)`);
    ok(t[4].flat && t.filter((x) => x.flat).length === 1, 'motif à plat en dernière case, et seulement lui');
    ok(!t[0].flat, 'grande image = mise en situation');
    ok(t.slice(0, 4).every((x) => x.fit === 'cover') && t[4].fit === 'contain', 'ambiances en cover, motif à plat entier (contain)');
    ok(t.every((x) => x.loaded), 'toutes les images chargées');
    ok(JSON.stringify(g.slideIds) === JSON.stringify(t.map((x) => x.id)) && JSON.stringify(g.dlgIds) === JSON.stringify(t.map((x) => x.id)), 'même ordre grille / carrousel / zoom');
    ok(g.label === 'Motif à plat', 'légende du motif à plat');
    // Zoom sur la 3e image
    await page.locator('media-gallery .media-gallery__grid > li').nth(2).locator('.product-media-container__zoom-button').click();
    await page.waitForTimeout(900);
    const z = await page.evaluate(() => {
      const d = document.querySelector('zoom-dialog dialog');
      const lis = [...d.querySelectorAll('.dialog-zoomed-gallery > li')];
      const vis = lis.map((li) => { const r = li.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); });
      const best = vis.indexOf(Math.max(...vis));
      const li = lis[best]; const r = li.querySelector('.product-media').getBoundingClientRect();
      return { open: d.open, best, ratio: r.width / r.height, natural: parseFloat(li.querySelector('.product-media').style.getPropertyValue('--ratio')) };
    });
    ok(z.open && z.best === 2, `zoom ouvert sur la bonne image (index ${z.best})`);
    ok(Math.abs(z.ratio - z.natural) < 0.03, `zoom au format d'origine (${z.ratio.toFixed(2)} / ${z.natural.toFixed(2)})`);
    await page.screenshot({ path: S + `zoom_${handle}.png` });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    ok(!(await page.evaluate(() => document.querySelector('zoom-dialog dialog').open)), 'fermeture du zoom (Échap)');
    await ctx.close();

    // ---------- Mobile ----------
    const mctx = await browser.newContext({ ...devices['iPhone 13'] });
    const m = await mctx.newPage();
    await m.goto(url, { waitUntil: 'load', timeout: 90000 }); await m.waitForTimeout(1500);
    console.log(`== ${handle} (mobile)`);
    const mm = await m.evaluate(() => {
      const mg = document.querySelector('media-gallery.media-gallery--murelle');
      const grid = mg.querySelector('.media-gallery__grid');
      const slides = [...mg.querySelectorAll('slideshow-slide')];
      const r0 = slides[0].getBoundingClientRect();
      return { gridHidden: getComputedStyle(grid).display === 'none', n: slides.length, w: r0.width, h: r0.height, x: r0.x,
        dots: mg.querySelectorAll('.slideshow-controls__dot, [ref="dots[]"], .slideshow-controls button').length,
        ratios: slides.map((s) => { const r = s.getBoundingClientRect(); return +(r.width / r.height).toFixed(2); }),
        lastFlat: slides[slides.length - 1].classList.contains('m-gallery__flat'),
        vw: innerWidth, sw: document.documentElement.scrollWidth };
    });
    ok(mm.gridHidden, 'grille masquée, carrousel affiché');
    ok(mm.n === 5, `${mm.n} diapositives`);
    ok(Math.abs(mm.w - mm.vw) < 2 && mm.x >= -1, `diapositive pleine largeur (${mm.w.toFixed(0)}×${mm.h.toFixed(0)} px)`);
    ok(mm.ratios.every((r) => Math.abs(r - 1.33) < 0.02), 'toutes les diapositives au format 4:3 : ' + mm.ratios.join(' '));
    ok(mm.lastFlat, 'motif à plat en dernière diapositive');
    ok(mm.sw <= mm.vw, `pas de défilement horizontal de la page (${mm.sw} / ${mm.vw})`);
    // Glisser vers la gauche
    const box = await m.locator('media-gallery slideshow-slide').first().boundingBox();
    const scroller = await m.evaluate(() => { const s = document.querySelector('media-gallery slideshow-slides'); return s ? s.scrollLeft : null; });
    await m.evaluate(() => { const s = document.querySelector('media-gallery slideshow-slides'); s.scrollBy({ left: s.clientWidth, behavior: 'instant' }); });
    await m.waitForTimeout(700);
    const after = await m.evaluate(() => { const s = document.querySelector('media-gallery slideshow-slides'); const sl = [...document.querySelectorAll('media-gallery slideshow-slide')]; return { left: s.scrollLeft, sel: sl.findIndex((x) => x.getAttribute('aria-hidden') === 'false') }; });
    ok(scroller === 0 && after.left > 300 && after.sel === 1, `défilement vers la 2e image (scrollLeft ${after.left}, active ${after.sel})`);
    await m.screenshot({ path: S + `mob_${handle}.png` });
    // Ouvrir le zoom depuis la diapositive active
    await m.locator('media-gallery slideshow-slide').nth(1).click();
    await m.waitForTimeout(900);
    const mz = await m.evaluate(() => { const d = document.querySelector('zoom-dialog dialog');
      const lis = [...d.querySelectorAll('.dialog-zoomed-gallery > li')];
      const vis = lis.map((li) => { const r = li.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) * Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)); });
      return { open: d.open, best: vis.indexOf(Math.max(...vis)) }; });
    ok(mz.open && mz.best === 1, `zoom mobile ouvert sur la bonne image (index ${mz.best})`);
    await mctx.close();
    void box;
  }
  await browser.close();
  console.log(`\n${fails} échec(s)`);
  process.exit(fails ? 1 : 0);
})();
