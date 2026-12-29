/* MURELLE : après l'inscription dans la fenêtre Klaviyo « -10 % » (formulaire UYvbNb), la remise MURELLE10 est appliquée au panier sans que le client ait un code à copier. */
(() => {
  let fait = false;
  window.addEventListener('klaviyoForms', (e) => {
    const d = e.detail || {};
    if (fait || d.formId !== 'UYvbNb' || (d.type !== 'submit' && d.type !== 'stepSubmit')) return;
    fait = true;
    fetch('/discount/MURELLE10?redirect=/cart.js', { credentials: 'same-origin' }).catch(() => { fait = false; });
  });
})();
