# Prompt Claude Chrome : contrôle complet de Google Ads avant le lancement du 30 décembre (lecture seule)

But : savoir si le compte est « carré » avant de passer en CPC manuel à 30 €/jour. Ne modifie rien. Le compte rendu sert à préparer les réglages du 30 (structure A/B/C, mots-clés négatifs).

Note : la commande test #1003 date du 24 déc. à 15 h 59. Le statut de l'action « Purchase » peut mettre 24 à 48 h à changer ; s'il n'a pas bougé le 24, relancer seulement l'étape 2 le 26.

```
Tu es dans Google Ads, compte 643-614-7684 (Murelle). LECTURE SEULE : ne modifie rien. Ne clique sur aucun bouton Enregistrer, Modifier, Corriger, Appliquer, Activer, Mettre en veille, Supprimer, ni sur « Appliquer » une recommandation. Tu peux ouvrir des pages, changer la période affichée, trier et lire. Si une page demande une connexion, un captcha, une validation ou un paiement, arrête-toi et dis-le.

Fais les 8 étapes dans l'ordre. Si une page est introuvable, écris « introuvable » et passe à la suite.

ÉTAPE 1 – Santé du compte
a) Y a-t-il un bandeau d'alerte en haut de l'écran (paiement, validation de l'annonceur, compte suspendu, règle enfreinte) ? Recopie-le mot pour mot.
b) Facturation > Récapitulatif : moyen de paiement enregistré (type seulement, pas de numéro), solde, date et montant du dernier paiement, message d'erreur éventuel.
c) Validation de l'annonceur (Facturation ou Paramètres du compte) : statut.
d) Paramètres du compte : marquage automatique (activé ou non), fuseau horaire, devise.
e) Recommandations > « Application automatique » : recommandations appliquées automatiquement, ou « aucune ».
f) Outils > Gestionnaire de données / Comptes associés : Merchant Center (numéro et statut), Shopify, Google Analytics.

ÉTAPE 2 – Mesure des ventes
Objectifs > Conversions > Récapitulatif, période « 7 derniers jours ». Pour chaque action « Google Shopping App … » : nom, statut exact, principale ou secondaire, toutes les conversions, valeur.
Ouvre « Google Shopping App Purchase » : statut, dernier signal reçu si affiché, messages de diagnostic mot pour mot, onglet « Pages Web », ligne « Suivi avancé des conversions ».
Rappel : le 24/12 à 15 h 30, Purchase, Begin Checkout, Add Payment Info et Search étaient en « Mauvaise configuration », Add To Cart en « En attente de conversions ».

ÉTAPE 3 – Réglages de la campagne « Shopping 1 »
Ouvre ses paramètres et relève : statut, type, objectif, compte Merchant Center et libellé de flux, filtre d'inventaire, priorité de campagne, produits en magasin (oui/non), réseaux (Réseau de Recherche, partenaires de recherche, YouTube/Discover si proposé), zones ciblées et zones exclues, option de zone (« Présence » ou « Présence ou intérêt »), langues, stratégie d'enchères, budget quotidien, calendrier de diffusion, ajustements par appareil, dates de début et de fin, exclusions de marques ou de contenu.
Liste aussi toutes les autres campagnes du compte avec leur statut.

ÉTAPE 4 – Groupes de produits
Dans « Shopping 1 » : nom et statut de chaque groupe d'annonces, enchère par défaut. Ouvre « Groupes de produits » : recopie l'arborescence telle qu'elle est (un seul groupe « Tous les produits » ou des subdivisions), avec l'enchère de chaque ligne.

ÉTAPE 5 – Produits
Onglet « Produits » de la campagne, période du 07/12/2026 à aujourd'hui, trié par coût décroissant. Pour chaque produit ayant au moins 1 impression : titre, ID de l'article, statut (éligible, limité, refusé et raison), impressions, clics, coût, CPC moyen.
Indique le nombre total de produits listés et le nombre de produits refusés ou limités.

ÉTAPE 6 – Termes de recherche
Insights et rapports > Termes de recherche, campagne « Shopping 1 », du 07/12/2026 à aujourd'hui, trié par clics décroissants.
Recopie les 60 premiers : terme | impressions | clics | coût.
Puis, en parcourant toute la liste, recopie à part tous les termes hors sujet, même avec 1 seul clic : autre produit que du papier peint (peinture, stickers, carrelage, toile, tableau, rideau, poster), « gratuit », « pas cher », « occasion », « destockage », noms d'enseignes ou de marques (Leroy Merlin, Castorama, Ikea, Action, Amazon, 4murs, etc.), « emploi », « tuto », « comment poser », « enlever », « décoller ».
Donne aussi le nombre total de termes et la part des clics classée « Autres termes de recherche ».

ÉTAPE 7 – Mots-clés négatifs et exclusions
Mots-clés négatifs de la campagne et des groupes d'annonces : liste complète, ou « aucun ». Outils > Bibliothèque partagée > Listes de mots clés à exclure : listes existantes et campagnes associées, ou « aucune ».

ÉTAPE 8 – Résultats et répartition
Période du 07/12/2026 à aujourd'hui, campagne « Shopping 1 » : impressions, clics, CTR, CPC moyen, coût, conversions, taux d'impressions, taux d'impressions perdues (budget), taux d'impressions perdues (classement). Si une colonne n'est pas affichée, écris « non affichée » sans modifier les colonnes.
Répartition par appareil (mobile, ordinateur, tablette) : clics et coût.
Répartition par jour sur les 7 derniers jours : clics et coût.

COMPTE RENDU, en français, court, sans commentaire inutile
COMPTE RENDU – Google Ads 643-614-7684 – contrôle avant lancement – date et heure
1) Santé du compte : alertes, facturation, validation, marquage automatique, application automatique, comptes associés
2) Conversions : tableau nom | statut le 24/12 à 15 h 30 | statut maintenant | conversions | valeur ; détail de Purchase
3) Réglages de « Shopping 1 » : une ligne par réglage ; autres campagnes
4) Groupes de produits : arborescence et enchères
5) Produits : tableau ; nombre de refusés ou limités
6) Termes de recherche : top 60, puis liste des termes hors sujet
7) Mots-clés négatifs et listes
8) Résultats, appareils, 7 derniers jours
9) Ce que tu n'as pas pu lire, et pourquoi
10) Modifications faites : aucune
```
