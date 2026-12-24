# Prompt Claude Chrome : relire le suivi des ventes Google Ads (lecture seule)

À lancer le 26 déc. 2026, 24 à 48 h après le second achat test (fenêtre Invité, cookies acceptés, carte bancaire, page « Merci » affichée 10 s). Point de comparaison : `DIAGNOSTIC-CONVERSIONS-2026-12-24.md`.

```
Tu es dans Google Ads, compte 643-614-7684 (Murelle). LECTURE SEULE : ne modifie rien, ne clique sur aucun bouton Enregistrer, Modifier, Corriger, Activer, Supprimer ou Appliquer. Ne change aucun réglage, aucune campagne, aucun budget. Tu peux seulement ouvrir des pages, changer la période affichée et lire.

Contexte : le 24/12/2026 à 15 h 30, quatre actions étaient en « Mauvaise configuration » (Purchase, Begin Checkout, Add Payment Info, Search) et Add To Cart était « En attente de conversions ». Depuis, un test d'ajout au panier et de début de paiement a été fait le 24/12 vers 15 h 40, puis un achat test de 9,90 € avec les cookies acceptés. Je veux savoir si Google a reçu ces signaux. Ces tests ne viennent pas d'un clic sur une annonce : le nombre de conversions peut rester à 0, c'est le STATUT qui compte.

ÉTAPE 1 – Statuts
Va dans Objectifs > Conversions > Récapitulatif, période « 7 derniers jours ».
Pour chacune des 7 actions « Google Shopping App … », relève mot pour mot : nom, statut exact, principale ou secondaire, « Toutes les conversions », « Valeur de toutes les conversions ».

ÉTAPE 2 – Détail de trois actions
Ouvre l'une après l'autre « Google Shopping App Purchase », « Google Shopping App Begin Checkout » et « Google Shopping App Add To Cart ».
Pour chacune, relève : statut, date de la dernière conversion ou du dernier signal reçu si elle est affichée, tous les messages de diagnostic mot pour mot, et le contenu de l'onglet « Pages Web » (adresses listées et dates, ou « Vous n'avez pas encore d'entrées »).
Pour Purchase, relève aussi la ligne « Suivi avancé des conversions ».
Ne clique sur aucun bouton de correction.

ÉTAPE 3 – Campagne
Va dans Campagnes, du 24/12/2026 à aujourd'hui. Pour « Shopping 1 », relève par jour : clics, coût, conversions.

COMPTE RENDU, en français, court
COMPTE RENDU – Google Ads 643-614-7684 – suivi des ventes – date et heure
1) Tableau : nom | statut le 24/12 | statut aujourd'hui | conversions | valeur
   (statuts du 24/12 : Purchase, Begin Checkout, Add Payment Info, Search = Mauvaise configuration ; Add To Cart = En attente de conversions ; Page View, View Item = Active)
2) Détail de Purchase, Begin Checkout et Add To Cart : statut, dernier signal, messages mot pour mot, onglet Pages Web
3) Campagne Shopping 1 par jour : clics | coût | conversions
4) Verdict en une ligne pour chacune des trois actions : signal reçu / signal non reçu / impossible à dire, avec la raison
5) Modifications faites : aucune
Si une page demande une connexion, un captcha ou une validation, arrête-toi et dis-le.
```
