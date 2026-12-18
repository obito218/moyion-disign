# Patch « Plan de pose personnalisé offert » (maquette A + B validée le 18/12/2026)

À appliquer sur une COPIE du thème en ligne (jamais sur le thème MAIN).

1. `blocks/murelle-checks.liquid` : boucle `(1..4)`, condition `or bs.item_4 != blank`,
   réglages `item_4` (texte) et `link_4` (url) ; si `link_4` est rempli pour le point 4,
   le texte est un lien souligné (`<a class="m-checks__link">`, couleur héritée).
2. Nouveau bloc `blocks/murelle-plan-offert.liquid` (ce dossier).
3. `templates/product.json` (seul gabarit produit → les 13 motifs) :
   - `murelle_checks.settings.item_4` = « Plan de pose personnalisé offert », `link_4` = `/pages/guide-de-pose` ;
   - nouveau bloc `murelle_plan_offert` (type `murelle-plan-offert`, `link_url` = `/pages/guide-de-pose`)
     inséré dans `block_order` entre `buy_buttons_eYQEYi` et `murelle_motifs`.
