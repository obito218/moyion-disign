---
name: gmc-audit-conformite
description: Audite une boutique Shopify contre les règles de Google Merchant Center (déclaration trompeuse, politiques, livraison, prix, images, droits) et livre un tableau constat → correction → preuve, plus la procédure en cas de suspension. À utiliser dès que l'utilisateur parle de GMC, Merchant Center, Google Shopping, compte suspendu, « déclaration trompeuse », produits refusés, validation GMC, « passer le GMC » ou « contourner le GMC », même sans dire « audit ». Conçu pour Murelle (papier peint panoramique sur mesure au m², murelle.fr) mais valable pour toute boutique Shopify française.
---

# Audit de conformité Google Merchant Center

But : que la revue Google ne trouve rien. Un compte passe la revue parce que le site est irréprochable ; aucune astuce ne remplace ça durablement.

## Ce que ce skill ne fait pas

Si l'utilisateur demande à « contourner » le GMC (nouveau compte après suspension, autre domaine, cloaking, fausse identité ou adresse, compte « whitelisté » acheté, page différente pour le robot et pour le client) : refuser en une phrase et expliquer pourquoi c'est perdant. Google l'interdit par la règle « Contournement des systèmes » ; il relie les comptes par paiement, domaine, identité et appareil, et ferme alors tous les comptes liés, Google Ads compris, en général sans appel. Puis enchaîner sur l'audit : c'est la réponse utile à sa vraie question (« comment être accepté »).

## Déroulé

1. **Relever l'état réel, ne pas le supposer.** Avec le connecteur Shopify (GraphQL Admin), lire :
   - `shop { name contactEmail shipsToCountries }` et les politiques (`shop { shopPolicies { type title body url } }`) ;
   - produits actifs : titre, description, variantes (`price`, `compareAtPrice`, `sku`), images (nombre, dimensions si disponibles), tags ;
   - pages publiées (`pages`) : mentions légales, CGV, à propos, contact ;
   - zones et tarifs de livraison si accessibles.
   Sans connecteur, demander une capture ou l'URL et marquer chaque ligne « déclaré par l'utilisateur ».
2. **Comparer à la grille** de `references/grille-gmc.md` (lire le fichier : il contient les 10 blocs de contrôle et les pièges propres au dropshipping et au sur-mesure).
3. **Livrer le tableau**, une ligne par point contrôlé, trié par gravité :

   | Point | État constaté (source, date) | Gravité | Correction | Comment vérifier |

   Gravité : **Bloquant** (cause directe de suspension : identité, retours, délai faux, prix incohérent, faux prix barré, faux avis, droits) · **Élevé** (refus de produits) · **Moyen** (performance).
4. **Conclure par l'ordre d'exécution** : les bloquants d'abord, et la règle « ne relier le flux / ne demander un examen qu'une fois tous les bloquants corrigés ». La première revue part dès l'envoi des premiers produits.

## Si le compte est déjà suspendu

1. Lire le motif dans Merchant Center > Problèmes. « Déclaration trompeuse » ne donne pas la cause : reprendre toute la grille.
2. Tout corriger sur le site, puis demander un examen **une seule fois**. Un refus peut bloquer la demande suivante plusieurs jours (durée non garantie : la lire dans le message de Google).
3. Pendant la suspension : aucun nouveau compte, aucun nouveau domaine.
4. En attendant : Google Ads Search, Meta Ads et Pinterest diffusent sans flux Merchant Center ; ils contrôlent quand même le site.

## Règles de rédaction

- Chaque constat cite sa source (requête Shopify, page lue, capture) et sa date. Ce qui n'a pas été vérifié est écrit « non vérifié ».
- Chiffres et noms précis, pas d'adjectifs. Phrases courtes, en français.
- Niveau de confiance explicite sur toute règle Google citée de mémoire ; les règles changent, renvoyer à support.google.com/merchants pour la version en vigueur.
- Terminer par 3 à 5 actions ordonnées, chacune avec son critère de réussite.
