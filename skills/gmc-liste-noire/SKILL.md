---
name: gmc-liste-noire
description: Vérifie une boutique Shopify contre la « Liste noire GMC » (formation Ecom Boss, module 3) - fausse urgence, comptes à rebours, pop-ups de ventes, fausses promos, prix incohérents, allégations, greenwashing, faux badges, faux avis, images avec texte, lorem ipsum, collections vides, liens sociaux morts - en contrôlant chaque point dans la boutique réelle (Admin GraphQL + code du thème + capture) et rend un tableau ✅/⚠️/❓ avec la correction. À utiliser dès que l'utilisateur demande de vérifier sa boutique avant Merchant Center, de passer la liste noire GMC, d'éviter un ban ou une suspension GMC, de savoir si une app, une promo, un badge, des avis ou un compte à rebours risquent de le faire refuser, ou avant d'ajouter du « branding » (promos, avis, urgence). Pour un audit complet identité/politiques/livraison, utiliser aussi gmc-audit-conformite.
---

# Vérification « Liste noire GMC »

Rend un verdict point par point sur ce qui fait refuser ou suspendre un compte Google Merchant Center pour pratiques trompeuses ou site inachevé. Chaque verdict repose sur une vérification faite dans la boutique, jamais sur une supposition.

La grille complète (5 familles, 15 points, et pour chacun : où chercher, quoi chercher, la correction) est dans `references/liste-noire.md`. Lis-la avant de commencer.

## Ce que ce skill corrige dans la fiche d'origine

La fiche de la formation dit « ce qu'il ne faut jamais afficher **avant validation** ». Dis à l'utilisateur, une fois, que ces règles valent **en permanence** :
- Google re-contrôle le site en continu ; une fausse urgence ou de faux avis ajoutés après validation peuvent suspendre le compte à tout moment.
- En France, fausse urgence, faux avis et faux prix barrés sont des pratiques commerciales trompeuses (Code de la consommation, contrôlées par la DGCCRF), validation Google ou pas. Un prix barré doit être le prix le plus bas pratiqué sur les 30 jours précédant la réduction.
Si l'utilisateur demande comment cacher ces éléments au robot de Google ou ne les montrer qu'après validation : refuse en une phrase (c'est du contournement, qui ferme le compte et les comptes liés) et propose la version honnête (vraie promo, vrais avis).

## Déroulé

1. **Collecter, en un minimum d'appels** (le connecteur Shopify et `theme_bash` sont limités en débit : regroupe les lectures) :
   - GraphQL : produits actifs (titre, description, variantes `price` / `compareAtPrice`, médias avec dimensions et alt), collections du menu et statut de leurs produits, pages publiées, politiques, apps installées (`appInstallations`).
   - Thème en ligne (`theme_bash`) : extensions d'app actives (`config/settings_data.json` → `.current.blocks`, `disabled`), liens sociaux (`.current` clés contenant `social`), recherches texte dans `sections blocks snippets templates layout` (lorem ipsum, compte à rebours, « vient d'acheter », stock limité, badges).
   - Une capture `theme_screenshot` mobile de l'accueil et d'une fiche produit, pour ce qui ne se lit que rendu (badges image, sections vides, bandeaux).
   Sans connecteur : demande des captures et marque chaque ligne « déclaré par l'utilisateur ».
2. **Juger chaque point** avec la grille. Trois verdicts :
   - ✅ conforme, avec la preuve (requête, fichier, capture) ;
   - ⚠️ à corriger, avec la correction précise ;
   - ❓ invérifiable d'ici (ex. passage en caisse, contenu chargé en JavaScript après la capture), avec le test que l'utilisateur doit faire.
   Une app installée n'est pas une infraction : regarde si elle est **branchée** sur le site (extension active, code dans le thème). Une section qui paraît vide sur une capture peut se charger après coup : classe-la ❓ et demande une vérification sur téléphone plutôt que de conclure.
3. **Rendre le tableau**, une ligne par point de la grille, dans l'ordre de la fiche :

   | Point de la liste noire | Verdict | Preuve | Correction |

4. **Finir** par 3 actions maximum, ordonnées, chacune avec son critère de réussite. Si tout est ✅, dis-le en une phrase et renvoie vers le reste du lancement (commande test, Merchant Center).

## Règles

- Ne corrige rien dans la boutique sans l'accord de l'utilisateur ; propose, puis applique s'il dit oui.
- Ne te contente pas de la liste : un prix barré, un badge ou un avis n'est un problème que s'il est faux ou trompeur. Une vraie promo (prix de référence = plus bas des 30 derniers jours) et de vrais avis vérifiés sont autorisés.
- Français, phrases courtes, chiffres et noms précis. Niveau de confiance sur toute règle Google citée de mémoire.
