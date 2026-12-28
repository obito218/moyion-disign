# Prompt Claude Chrome : audit complet avant lancement (Merchant Center, Google Ads, Shopify, Clarity, site)

Version de l'utilisateur du 28 déc. 2026, blancs remplis. Déjà lu par Claude le même jour et retiré du prompt : thème en ligne, forfait, livraison, sessions Shopify, paniers abandonnés, prix et photos de la fiche.

```
Audit en LECTURE SEULE de la boutique MURELLE (murelle.fr). Outils, dans cet ordre : Merchant Center, Google Ads, Shopify, Microsoft Clarity, puis test du site.

CONTEXTE
- Période A (avant) : du 07/12/2026 au 22/12/2026
- Période B (après) : du 24/12/2026 à aujourd'hui. Le 23/12 est exclu : c'est le jour du changement.
- Ce qui a changé entre A et B : nouvelle fiche produit avec calculateur compact (23/12), 16 nouvelles images de salon envoyées à Merchant Center (23/12), 50 mots clés à exclure ajoutés (24/12). La période B contient aussi Noël : ces effets sont mélangés, ne les attribue pas à une seule cause.
- Tests à ne pas compter comme de vrais clients : les 2 ajouts au panier et la commande #1003 du 24/12.
- Décision à prendre après l'audit : passer le 30/12 en CPC manuel à 30 €/jour, ou reporter au 04/01.

RÈGLES
- Ne modifie rien. Ne clique jamais sur Enregistrer, Activer, Supprimer, Rembourser, Soumettre, Corriger, Mettre à jour ou Demander un examen. N'accepte aucune recommandation. N'ouvre aucun formulaire d'identité ou de paiement.
- Autorisé : changer les dates, les filtres et le tri, ajouter des colonnes d'affichage dans Google Ads, déplier un panneau puis cliquer sur Annuler.
- Mot de passe, code, captcha ou pièce d'identité demandé : passe à la suite et note-le.
- Aucune donnée personnelle : ni nom, e-mail, téléphone, adresse, IBAN, SIRET, numéro fiscal ou numéro de carte. Écris « renseigné » ou « manquant ».
- Recopie chiffres et messages exactement. Information introuvable : « non lu », avec la raison. N'estime rien.
- Si deux outils ou deux écrans se contredisent, donne les deux chiffres.
- Écris le compte rendu de chaque partie dans la discussion, en bloc de code, avant de passer à la suivante.

PARTIE 1 – MERCHANT CENTER (compte 5920956633)
1) Alertes du compte, onglet Attention requise, Qualité du magasin, mot pour mot.
2) Produits : total, approuvés, limités, refusés, en attente (attendu : 26 approuvés). Chaque produit non approuvé : titre et raison exacte.
3) Image principale de chaque motif : photo de salon ou motif à plat, mention « En cours » ou non.
4) Livraison France (attendu : 3 à 5 jours ouvrés, 0 €). Retours : période, frais, et cohérence avec le texte du site.
5) Prix Signature et Adhésive de Jardin des Brumes, Éden et L'Écho des Forêts, comparés au site public (attendu : 45 €/m² et 53 €/m²).

PARTIE 2 – GOOGLE ADS (compte 643-614-7684, campagne « Shopping 1 »)
1) Alertes et notifications, mot pour mot.
2) Statut, enchères, CPC max, budget, réseaux, zone, nombre de mots clés à exclure (attendu : 115).
3) Périodes A et B : impressions, clics, CTR, CPC moyen, coût, conversions, part d'impressions, part perdue (budget) et (classement).
4) Par produit, A + B : titre, impressions, clics, CTR, CPC moyen, coût. Vérifie que la somme égale le total de la campagne.
5) Termes de recherche de la période B avec au moins 1 clic : terme, clics, coût. Marque : hors sujet, enseigne concurrente, langue étrangère. Donne le coût total de chaque groupe. N'exclus rien.
6) Par appareil, A + B : clics et coût.
7) Conversions : statut et volume de chaque action.
8) Facturation : solde, prochain débit, moyen de paiement de secours (oui ou non). Promotion 400 € : montant compté, date limite, dépense par jour nécessaire pour l'atteindre.

PARTIE 3 – SHOPIFY (admin cdskau-zu)
1) Accueil et alertes, mot pour mot.
2) Paiements : bandeaux, moyens de paiement à risque, date limite, statut du bloc « Représentant » s'il est visible sans formulaire.
3) Versements : solde, prochain versement, échecs ou suspensions.
4) TVA France : collectée ou non.
5) Domaine : statut. E-mail expéditeur : authentification et DMARC, mot pour mot.
6) Factures impayées, applications installées, celles payantes ou en essai avec leur prix.

PARTIE 4 – MICROSOFT CLARITY (projet Murelle)
1) A et B : sessions, part de mobile, temps actif, défilement, pages par session.
2) A et B : clics de rage, clics sans effet, retours rapides, défilement excessif, erreurs JavaScript (nombre et message).
3) Les 2 fiches produit les plus vues sur mobile en B, carte des clics : cookies, photos, Largeur, Hauteur, gamme, « Calculer mon prix », « Ajouter au panier », WhatsApp.
4) Mêmes pages, carte de défilement : part des visiteurs qui atteignent le calculateur, puis « Ajouter au panier ». Donne les bornes si Clarity mesure par paliers.
5) 8 enregistrements Google + mobile + fiche produit, en B, avec le plus de temps ACTIF (ignore les onglets masqués). Une ligne chacun : durée totale, temps actif, actions, point d'arrêt, blocage apparent. Vérifie que chaque session est bien sur mobile. Précise si tu as vu la vidéo entière ou des extraits.

PARTIE 5 – FENÊTRE COOKIES (navigation privée, largeur mobile, thème EN LIGNE)
Vérifie d'abord que la page n'affiche pas l'aperçu d'un thème brouillon. Ouvre https://murelle.fr/products/jardin-des-brumes : la fenêtre cookies s'affiche-t-elle, que cache-t-elle (titre, prix, calculateur, bouton), quels boutons sont visibles, et peut-on refuser en un clic ? N'ajoute rien au panier. Remets la fenêtre à sa taille d'origine.

SYNTHÈSE FINALE, en français, en bloc de code
1) Verdict en une phrase sur la décision à prendre.
2) Tableau : point | état constaté | outil | bloquant (oui, non, à vérifier)
3) Les 5 problèmes les plus graves, avec la preuve chiffrée et ton niveau de confiance.
4) Comparaison A / B : ce que les chiffres permettent de conclure, et ce que le volume ne permet pas de conclure.
5) Non lu, et pourquoi.
6) Actions à faire, dans l'ordre, avec le signe qui montre que c'est réglé.
7) Modifications faites : aucune. Signale toute trace laissée (visites du site, dates ou colonnes changées).
```
