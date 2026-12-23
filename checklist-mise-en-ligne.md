# Checklist du jour de mise en ligne — MURELLE

Thème à publier : « MURELLE – copie réassurance (non publiée) 7 déc » (211012649300).
Thème en ligne actuel : « MURELLE – 27 nov » (210120212820), à garder comme sauvegarde.
C'est l'utilisateur qui publie. Claude prépare et vérifie, et ne publie jamais.

## 1. Livraison offerte pour tout (AVANT de publier)
- [x] Shopify > Livraison : dans le profil général, tarif Standard à 0 € sans minimum, et suppression du tarif à 4,90 €
- [x] Bandeau vert du haut : remplacer « Livraison offerte dès 50 € d'achat » par « Livraison offerte »
- [x] Page Livraison et CGV (article 7) : livraison offerte, sans seuil
- [x] Réglages du thème > Panier MURELLE : textes de livraison du panier (cart_shipping_*)
- [ ] Merchant Center : vérifier les frais de livraison 24 à 48 h après la mise en ligne
- [ ] Profil de livraison « Échantillons » : à supprimer s'il ne sert plus

## 2. Offre échantillon
- [x] Bloc échantillon de la fiche produit : décocher « Aperçu sans produit échantillon »
- [x] Produit échantillon : passer de Brouillon à Actif, sur la Boutique en ligne seulement (pas sur Google & YouTube) — fait le 10 déc. ~1 h
- [x] Le masquer des collections, de la recherche et des recommandations (10 déc. : seo.hidden + filtre dans les 4 listes de produits de la copie ; vérifié, 13 motifs dans « Tous les produits »)
- [ ] Tester un panier avec seulement un échantillon, un panier mixte, le tiroir panier, sur ordinateur et sur mobile
- [x] Code `MONECHANTILLON` (créé le 8 déc., 9,90 €, 3 collections papier peint, 1 fois par client) : vérifier qu'il est toujours actif
- [ ] Klaviyo : passer les 2 flows « Échantillon – 1. Validé » et « Échantillon – 2 à 4. Expédié » de Brouillon à Live (chaque e-mail ET le flow)
- [ ] Klaviyo : vérifier que l'e-mail 2 (code) part aussi aux clients non inscrits à la newsletter (statut transactionnel)
- [~] Commande d'échantillon test n° 1 juste après la publication (paiement en mode test) : e-mail 1 reçu en moins de 5 min ; puis la marquer expédiée (crée l'événement « Fulfilled Order » dans Klaviyo)
  - 23 déc. : commande #1002 (paiement réel, 9,90 €) passée à 18 h 21 et marquée expédiée à 18 h 48. E-mail 1 Klaviyo NON reçu (flow en brouillon). Reste : passer les flows en Live avec `murelle/emails/klaviyo/PROMPT-claude-chrome-klaviyo-2026-12-23.md`, puis refaire un envoi réel.
- [ ] Klaviyo, flow B « Échantillon – 2 à 4. Expédié » : ajouter le filtre du déclencheur « Items contient Échantillon MURELLE » (en plus de « $value < 40 ») dès que le champ Items apparaît, PUIS seulement passer le flow B en Live
- [ ] Commande d'échantillon test n° 2, marquée expédiée : e-mail 2 reçu avec le code MONECHANTILLON ; une commande de papier peint test ne doit déclencher aucun e-mail échantillon
- [ ] E-mail Shopify « Confirmation d'expédition » (encadré ajouté le 8 déc., ligne 250, sauvegarde du code d'origine dans la note de l'utilisateur) : l'encadré « VOTRE CODE : MONECHANTILLON » apparaît pour la commande d'échantillon test, et PAS pour une commande de papier peint

## 3. Cohérence des délais
- [ ] Les délais sont identiques partout : bandeau du panier (3 à 5 jours ouvrés depuis le 18 déc.), réassurance de la fiche (« Livré en 3 à 5 jours ouvrés »), page Livraison, CGV, récapitulatif du panier

## 4. Contrôles finaux
- [ ] Comparer le thème en ligne avec la copie (aucune régression)
- [ ] Contrôle des règles Google Merchant Center et de la liste noire GMC
- [ ] Popup Klaviyo -5 % : vérifier qu'elle est active sur le nouveau thème si on la veut en ligne
- [ ] Après publication : une fiche produit, le panier et le tiroir sur iPhone, et aucune erreur dans Clarity

## 5. Google Ads (avant de passer à 30 €/jour le 13 déc.)
- [ ] Google Ads > Objectifs > Conversions > « Google Shopping App Purchase » : recopier le message exact de « Mauvaise configuration » (état au 9 déc. : Purchase, Begin Checkout et Add Payment Info en « Mauvaise configuration »)
- [ ] Shopify > Paramètres > Événements clients : « Google & YouTube » est « Connecté »
- [ ] Achat réel de petit montant (puis remboursement), fait par l'utilisateur depuis un clic sur l'annonce ou une URL avec ?gclid : la conversion « Achat » apparaît dans Google Ads sous 24 h. Sans ça, pas de passage à 30 €/jour
- [ ] Flux supplémentaire Merchant Center (titres avec « panoramique » pour Jardin des Brumes, Jungle Nocturne, Clairière d'Automne, L'Écho des Bois) : 0 refus, nouveaux titres visibles sous 1 à 3 jours
- [ ] Validation en deux étapes activée sur le compte Google
- [ ] Mots-clés négatifs : 17 ajoutés le 9 déc. (liste « MURELLE – négatifs sûrs » : 48 → 65) ; vérifier dans Termes de recherche qu'il n'y a plus de clics sur leroy merlin, 4 murs, challans
