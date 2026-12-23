# Prompt Claude Chrome : vérifier le suivi des ventes Google Ads (lecture seule)

À lancer le 24 déc. 2026 au matin, après la commande test #1002 du 23 déc. à 18 h 21 (échantillon, 9,90 €).

```
Tu es dans Google Ads, compte 643-614-7684 (Murelle). LECTURE SEULE : ne modifie rien, ne clique sur aucun bouton Enregistrer, Modifier, Corriger, Activer, Supprimer ou Appliquer. Ne change aucun réglage, aucune campagne, aucun budget. Tu peux seulement ouvrir des pages, changer la période affichée et lire.

Contexte : une vraie commande test de 9,90 € a été passée sur murelle.fr le 23/12/2026 à 18 h 21 (heure de Paris). Je veux savoir si Google Ads a vu cette vente.

ÉTAPE 1 – Liste des conversions
Va dans Objectifs > Conversions > Récapitulatif. Mets la période sur « 7 derniers jours » (aujourd'hui inclus si possible).
Pour CHAQUE action de conversion de la liste, relève mot pour mot :
- nom de l'action
- source (par exemple Site Web, application Google & YouTube)
- statut exact (par exemple « Non validée », « Aucune conversion récente », « Enregistrement des conversions », « Inactive », « Attention requise »)
- optimisation de l'action : principale ou secondaire
- nombre de conversions et valeur de conversion sur la période

ÉTAPE 2 – Détail de l'achat
Ouvre l'action d'achat (son nom contient « Purchase », par exemple « Google Shopping App Purchase »).
Relève : statut, date de la dernière conversion enregistrée si elle est affiché, valeur, catégorie, modèle d'attribution, période de suivi des conversions après clic.
Ouvre l'onglet Diagnostics s'il existe et recopie chaque message affiché, mot pour mot.
Ne clique sur aucun bouton de correction.

ÉTAPE 3 – Campagne
Va dans Campagnes, période « 23/12/2026 au 24/12/2026 ». Pour la campagne Shopping, relève : clics, coût, conversions, valeur de conversion.
Si la colonne Conversions n'est pas affichée, dis-le sans modifier les colonnes.

ÉTAPE 4 – Compte rendu
Rends un compte rendu en français, sous cette forme :
COMPTE RENDU – Google Ads 643-614-7684 – suivi des ventes – date et heure
1) Tableau des actions de conversion (nom | source | statut | principale ou secondaire | conversions | valeur)
2) Détail de l'action d'achat et messages de diagnostic, mot pour mot
3) Campagne Shopping du 23 au 24/12 : clics | coût | conversions | valeur
4) La vente de 9,90 € du 23/12 apparaît-elle ? (oui / non / impossible à dire, avec la raison)
5) Modifications faites : aucune
Si une page demande une connexion, un captcha ou une validation, arrête-toi et dis-le.
```
