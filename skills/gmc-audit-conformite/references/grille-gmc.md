# Grille de contrôle GMC

Sources : règles Google Merchant Center (déclaration trompeuse, pratiques commerciales inacceptables, contournement des systèmes, exigences de livraison et de retour, règles sur les images) ; Code de la consommation (France) ; checklist du module 3 « Préparer sa boutique au GMC » de la formation Ecom Boss, que ce fichier reprend et complète.

## 1. Identité et coordonnées — Bloquant
- Mentions légales accessibles en 1 clic depuis le pied de page : nom ou raison sociale, SIREN/SIRET, adresse postale complète, e-mail, téléphone, hébergeur (LCEN art. 6).
- E-mail professionnel sur le domaine (contact@domaine), identique partout : site, notifications Shopify, Merchant Center > Informations sur l'entreprise. Une adresse Gmail personnelle comme e-mail boutique affaiblit la confiance.
- Mêmes nom, adresse et téléphone sur le site et dans Merchant Center ; vérifier le téléphone dans Merchant Center.
- Page « À propos » réelle (pas de texte générique, pas d'équipe inventée).

## 2. Politiques — Bloquant
- CGV, politique de retour et remboursement, livraison, confidentialité, mentions légales : publiées et liées dans le pied de page.
- Retours : délai, procédure, exceptions, **adresse de retour**. Sur-mesure : exclusion du droit de rétractation (art. L221-28 3°) annoncée avant l'achat ; garantie légale de conformité 2 ans toujours due.
- Déclarer la politique de retour aussi dans Merchant Center > Retours, à l'identique.
- Médiateur de la consommation cité dans les CGV.

## 3. Livraison — Bloquant si le délai est faux
- Coût affiché avant paiement, identique dans Merchant Center > Livraison.
- Délai **chiffré** : délai de traitement (fabrication) + délai d'acheminement, sur la fiche produit, dans les CGV et dans Merchant Center. Pas de « livraison rapide » sans chiffre.
- Dropshipping / impression à la demande : utiliser le délai réel constaté chez le fournisseur, pas celui annoncé par l'annonce AliExpress. Un délai annoncé plus court que le réel suffit à une suspension pour déclaration trompeuse.
- Transporteur nommé si possible.

## 4. Prix — Bloquant si incohérent ou trompeur
- Prix TTC identique : flux, page produit, données structurées, panier.
- Produits au m² : le prix du flux = prix de la configuration affichée par défaut sur la page. Si la commande minimale dépasse 1 m², envoyer le prix du minimum (sinon « prix incorrect »).
- Prix barré (`compareAtPrice`) : seulement s'il correspond au prix le plus bas pratiqué sur les 30 jours précédant la réduction (Code de la consommation, art. L112-1-1). Un barré permanent ou inventé = déclaration trompeuse + infraction. Sur une boutique sans historique de vente, recommander : aucun prix barré.
- Pas de changement de prix par JavaScript ou géolocalisation sans mise à jour du flux.

## 5. Promesses et preuves sociales — Bloquant
- Aucune affirmation invérifiable : « fabriqué en France », « écologique », « n°1 », « 100 % garanti », certifications sans référence.
- Pas de faux avis (importés d'AliExpress ou inventés), pas de faux compte à rebours, pas de faux « stock limité », pas de faux compteur de visiteurs.
- Photos générées ou retouchées par IA : acceptables pour une mise en situation si le produit réel est fidèle ; jamais pour faire passer un rendu pour une photo d'un produit qui n'existe pas tel quel.

## 6. Droits sur les visuels — Bloquant
- Pour chaque motif : source, licence, date, preuve (registre). Motif repris d'une annonce AliExpress ou d'un artiste sans licence écrite = à retirer du flux.
- Un ayant droit peut faire retirer un produit par plainte ; des plaintes répétées exposent le compte.
- Pas de marque tierce dans titres, descriptions, images.

## 7. Images — Élevé
- Image principale ≥ 1000 × 1000 px conseillé (minimum Google : 100 × 100, 250 × 250 pour l'habillement).
- Sans filigrane, logo fournisseur, texte promotionnel, badge, bordure.
- Fidèle au produit et à la variante.

## 8. Titres et descriptions — Élevé
- Titre ≤ 150 caractères, infos clés au début, factuel, sans « promo », « -50 % », majuscules intégrales, emoji, « !!! ».
- Description : usage, caractéristiques chiffrées (matière, grammage, finition, dimensions), pose, contenu du colis, limites. Cohérente avec titre et flux.

## 9. Site et tunnel — Bloquant si cassé
- Site terminé : aucune page vide, « en construction », lorem ipsum, lien cassé, produit fantôme (archivé visible, collection vide).
- HTTPS, responsive mobile.
- Commande test réelle de bout en bout (paiement, e-mail de confirmation depuis l'adresse pro).
- Moyens de paiement visibles avant paiement.

## 10. Données techniques — Moyen
- Identifiants : sur-mesure sans GTIN → `identifier_exists = no`, marque = nom de la boutique, `mpn` = SKU.
- Données structurées (schema.org Product) sans divergence avec le contenu visible.
- Consentement cookies (mode consentement v2) pour diffuser dans l'EEE.

## Pièges propres à Murelle (papier peint sur mesure, dropshipping)
- Motifs issus d'annonces AliExpress : registre des droits avant tout envoi au flux.
- Délai réel d'impression + transport depuis le fournisseur : à mesurer sur une vraie commande.
- Prix au m² et arrondi au m² supérieur : vérifier que le prix du flux = prix affiché par défaut.
- Non-reprise du sur-mesure : déjà écrite dans les fiches (vérifié le 29/11/2026) ; doit aussi figurer dans les CGV.
