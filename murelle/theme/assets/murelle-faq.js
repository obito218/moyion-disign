/* MURELLE : questions fréquentes (sections/murelle-faq.liquid).
   - Une seule question ouverte à la fois (data-m-faq-single), ouverture et fermeture douces.
   - Bouton « guide de mesure » : ouvre l'aide du configurateur de la fiche produit.
   Sans JavaScript : <details name="…"> garde l'accordéon exclusif natif. */
(function () {
  if (window.__mFaqBooted) return;
  window.__mFaqBooted = true;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

  function answerOf(item) { return item.querySelector('.m-faq__answer'); }

  function stop(item) {
    if (item._mAnim) { item._mAnim.cancel(); item._mAnim = null; }
    item.classList.remove('is-closing');
    var a = answerOf(item);
    if (a) a.style.overflow = '';
  }

  function openItem(item) {
    stop(item);
    item.open = true;
    var a = answerOf(item);
    if (reduce || !a || !a.animate) return;
    var h = a.offsetHeight, pb = getComputedStyle(a).paddingBottom;
    a.style.overflow = 'hidden';
    var anim = a.animate(
      [{ height: '0px', paddingBottom: '0px', opacity: 0 }, { height: h + 'px', paddingBottom: pb, opacity: 1 }],
      { duration: 260, easing: EASE }
    );
    item._mAnim = anim;
    anim.onfinish = function () { a.style.overflow = ''; item._mAnim = null; };
  }

  function closeItem(item) {
    stop(item);
    var a = answerOf(item);
    if (reduce || !a || !a.animate) { item.open = false; return; }
    var h = a.offsetHeight, pb = getComputedStyle(a).paddingBottom;
    item.classList.add('is-closing');
    a.style.overflow = 'hidden';
    var anim = a.animate(
      [{ height: h + 'px', paddingBottom: pb, opacity: 1 }, { height: '0px', paddingBottom: '0px', opacity: 0 }],
      { duration: 200, easing: EASE }
    );
    item._mAnim = anim;
    anim.onfinish = function () {
      item.open = false;
      item.classList.remove('is-closing');
      a.style.overflow = '';
      item._mAnim = null;
    };
  }

  function initSingle(root) {
    var items = Array.prototype.slice.call(root.querySelectorAll('details.m-faq__item'));
    items.forEach(function (item) {
      item.removeAttribute('name');
      var summary = item.querySelector('summary');
      if (!summary) return;
      summary.addEventListener('click', function (event) {
        event.preventDefault();
        if (item.open && !item.classList.contains('is-closing')) { closeItem(item); return; }
        items.forEach(function (other) {
          if (other !== item && other.open && !other.classList.contains('is-closing')) closeItem(other);
        });
        openItem(item);
      });
    });
  }

  function initMeasure(root) {
    var help = document.querySelector('details.m-config__help');
    if (!help) return;
    root.querySelectorAll('[data-m-faq-measure]').forEach(function (button) {
      var wrap = button.closest('[data-m-faq-measure-wrap]');
      if (wrap) wrap.hidden = false;
      button.addEventListener('click', function () {
        help.open = true;
        help.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
        var summary = help.querySelector('summary');
        if (summary) summary.focus({ preventScroll: true });
      });
    });
  }

  function init(root) {
    if (root._mFaq) return;
    root._mFaq = true;
    if (root.hasAttribute('data-m-faq-single')) initSingle(root);
    initMeasure(root);
  }

  function boot(scope) {
    (scope || document).querySelectorAll('.m-faq[data-m-faq]').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { boot(); });
  } else {
    boot();
  }
  document.addEventListener('shopify:section:load', function (event) { boot(event.target); });
  document.addEventListener('shopify:block:select', function (event) {
    var item = event.target && event.target.closest && event.target.closest('details.m-faq__item');
    if (item) item.open = true;
  });
})();
