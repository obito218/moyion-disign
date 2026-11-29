---
name: gmc-optimisation-flux
description: Optimise le flux produits Google Merchant Center d'une boutique Shopify pour gagner en visibilité et en ROAS sur Google Shopping et Performance Max - titres, product_type, catégorie Google, attributs, prix unitaire au m², custom labels par gamme et marge, flux supplémentaire, images, puis suivi des diagnostics. À utiliser dès que l'utilisateur parle d'optimiser, améliorer ou « maximiser » le GMC, le flux Shopping, les titres produits Google, les custom labels, la structure des campagnes Shopping/PMax ou des produits « limités » / peu affichés. Pour la conformité et les suspensions, utiliser plutôt gmc-audit-conformite. Conçu pour Murelle (papier peint panoramique sur mesure au m²).
---

# Optimisation du flux Google Merchant Center

Prérequis : la boutique passe la conformité (skill `gmc-audit-conformite`). Optimiser un flux sur un compte qui sera suspendu ne sert à rien : vérifier d'abord, en une ligne, qu'il n'y a pas de bloquant connu.

Principe : Google Shopping n'a pas de mots-clés. Il associe une recherche à un produit à partir du **titre**, de la **description**, du **product_type** et de la **catégorie**, puis trie par pertinence et enchère. Le titre est donc le levier n°1 ; les custom labels servent à piloter les enchères par marge.

## Déroulé

1. **Lire le catalogue réel** via le connecteur Shopify : titres, descriptions, variantes (prix, SKU), tags, collections, images. Lire aussi les prix/marges de la feuille ROAS si l'utilisateur en a une (Murelle : demander le lien ou le retrouver dans la liste d'artifacts).
2. **Titres** : produire un tableau titre actuel → titre flux proposé, avec la formule de `references/attributs.md`. Le titre du flux peut différer du titre de la page (via flux supplémentaire) mais doit décrire exactement le même produit.
3. **Attributs** : remplir la table d'attributs de `references/attributs.md` pour chaque produit (catégorie, product_type, identifiants, prix unitaire, matière, couleur, motif).
4. **Custom labels** : proposer le découpage (gamme, marge, univers, statut de test) et la structure de campagne qui l'exploite.
5. **Livrer le flux supplémentaire** sous forme de tableau (ou CSV) prêt à coller dans une Google Sheet reliée à Merchant Center > Sources de données > Ajouter une source supplémentaire. Colonnes : `id` puis uniquement les attributs modifiés. Préciser que l'`id` doit être exactement celui envoyé par l'app Google & YouTube (format `shopify_FR_<product_id>_<variant_id>` le plus souvent — à vérifier dans Merchant Center > Produits avant de coller).
6. **Suivi** : dire quoi regarder après 7 et 30 jours (voir `references/attributs.md`, section Diagnostics) et quel seuil déclenche une action.

## Règles

- Ne jamais ajouter au titre ce qui n'est pas vrai sur la page (« promo », « livraison offerte » si conditionnelle, « fabriqué en France »).
- Un attribut inconnu reste vide : un attribut faux est pire qu'un attribut manquant.
- Chiffrer chaque recommandation quand c'est possible (marge par gamme, ROAS cible = 1 / taux de marge brute après pub).
- Indiquer la confiance sur toute spécification Google citée de mémoire et renvoyer à la spécification officielle des données produit pour validation.
- Terminer par 3 à 5 actions ordonnées avec critère de réussite.
