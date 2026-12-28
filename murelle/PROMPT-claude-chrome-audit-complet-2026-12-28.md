# Prompt Claude Chrome : audit complet avant lancement (Shopify, Clarity, Google Ads, Merchant Center)

Lecture seule. Demandé par l'utilisateur le 28 déc. 2026. Remplace le prompt « Merchant Center et termes » du même jour.

```
Audit en LECTURE SEULE de la boutique MURELLE (murelle.fr) avant le lancement des publicités du 30 décembre. Quatre outils, dans cet ordre : Merchant Center, Google Ads, Shopify, Microsoft Clarity.

RÈGLES
- Ne modifie rien. Ne clique sur aucun bouton Enregistrer, Appliquer, Activer, Supprimer, Rembourser, Soumettre ou Demander un examen. N'accepte aucune recommandation. Tu peux changer les dates et les filtres d'affichage.
- Si une page demande un mot de passe, un code, un captcha, un paiement ou une pièce d'identité : passe à la partie suivante et note-le.
- Ne recopie aucune donnée personnelle : pas de nom, d'e-mail, de téléphone ni d'adresse de client, pas d'IBAN, de SIRET ou de numéro fiscal. Écris « renseigné » ou « manquant ».
- Recopie les chiffres et les messages exactement. Si tu ne trouves pas une information, écris « non lu ». N'estime rien.
- À la fin de CHAQUE partie, écris tout de suite son compte rendu dans la discussion, avant de passer à la suivante.

PARTIE 1 – MERCHANT CENTER (compte 5920956633)
1) Alertes du compte et des produits, mot pour mot.
2) Produits : total, approuvés, limités, refusés, en attente. Pour chaque produit non approuvé : titre et raison exacte.
3) Images principales des motifs Éden, Jardin des Brumes, L'Écho des Forêts, Brume d'autrefois, Jungle Nocturne, Élégance des Brumes, Clairière d'Automne, L'Écho des Bois, Composition : photo de salon ou motif à plat ? Mention « En cours » ou non ?
4) Livraison France : délai et prix. Attendu : 3 à 5 jours ouvrés, 0 €. Politique de retour : ce qui est affiché.
5) Jardin des Brumes : prix Signature et Adhésive dans Merchant Center, comparés à https://murelle.fr/products/jardin-des-brumes.

PARTIE 2 – GOOGLE ADS (compte 643-614-7684, campagne « Shopping 1 »)
1) Alertes et notifications du compte, mot pour mot.
2) Campagne : statut, stratégie d'enchères, CPC max, budget, réseaux, zone ciblée, nombre de mots clés à exclure (attendu : 115).
3) Deux périodes, 7 au 23 décembre puis 24 décembre à aujourd'hui : impressions, clics, CTR, CPC moyen, coût, conversions, part d'impressions, part d'impressions perdue (budget) et (classement).
4) Par produit, du 7 décembre à aujourd'hui : titre, impressions, clics, CTR, CPC moyen, coût.
5) Termes de recherche du 24 décembre à aujourd'hui avec au moins 1 clic : terme, clics, coût. Marque ceux qui n'ont aucun rapport avec un papier peint panoramique. N'exclus rien.
6) Par appareil, du 7 décembre à aujourd'hui : clics et coût.
7) Objectifs > Conversions : statut exact de chaque action.
8) Facturation : promotion « 400 € » (date limite, montant déjà compté), moyen de paiement de secours (oui ou non).

PARTIE 3 – SHOPIFY (admin cdskau-zu)
1) Accueil et notifications : toute alerte, mot pour mot.
2) Paramètres > Paiements : bandeaux d'alerte, statut du bloc « Représentant », date limite affichée. N'ouvre aucun formulaire de modification.
3) Finances > Versements : solde, prochain versement (date et montant), versements en échec ou suspendus.
4) Paramètres > Taxes : collecte de la TVA en France activée ou non.
5) Paramètres > Expédition et livraison : zones, tarifs, délai affiché pour la France.
6) Paramètres > Domaines : statut de murelle.fr, alerte éventuelle.
7) Paramètres > Notifications : état de l'authentification de l'adresse d'expéditeur (authentifiée ou non), mot pour mot.
8) Paramètres > Forfait et Facturation : forfait, facture impayée ou non.
9) Applications installées : liste complète, et celles en essai ou payantes, avec leur prix.
10) Analyses, du 24 décembre à hier : sessions, taux d'ajout au panier, paiements commencés, commandes, sessions par source et par appareil.
11) Paniers abandonnés depuis le 23 décembre : nombre seulement.

PARTIE 4 – MICROSOFT CLARITY (projet MURELLE)
Deux périodes, 7 au 22 décembre puis 24 décembre à aujourd'hui, pour comparer l'ancienne et la nouvelle fiche produit.
1) Sessions, part de mobile, temps actif moyen, défilement moyen, pages par session.
2) Clics de rage, clics sans effet, retours rapides, défilement excessif : part des sessions. Erreurs JavaScript : nombre et message.
3) Fiches produit sur mobile, du 24 décembre à aujourd'hui, carte des clics de https://murelle.fr/products/jardin-des-brumes puis https://murelle.fr/products/elegance-des-brumes : clics sur Largeur, Hauteur, choix de gamme, bouton d'achat, lien WhatsApp, photos.
4) Carte de défilement des mêmes pages : pourcentage de visiteurs qui atteignent le calculateur, puis le bouton d'achat.
5) Regarde 8 enregistrements de visiteurs venus de Google sur mobile, sur une fiche produit, depuis le 24 décembre, en prenant les plus longs. Pour chacun, une ligne : durée, ce que la personne fait, où elle s'arrête, ce qui semble la bloquer.

SYNTHÈSE FINALE, en français
1) Tableau : point | état constaté | outil | bloquant pour le 30 décembre (oui, non, à vérifier)
2) Les 5 problèmes les plus graves, avec la preuve chiffrée
3) Ce qui est « non lu », et pourquoi
4) Modifications faites : aucune
```
