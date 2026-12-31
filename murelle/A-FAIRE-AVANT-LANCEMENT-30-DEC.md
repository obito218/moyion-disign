# À faire avant le lancement des publicités (30 décembre 2026)

État au 24 décembre. « Bloquant » = ne pas lancer tant que ce n'est pas fait.

## Bloquant

| # | Quoi | Qui | Quand | Réussi si |
|---|---|---|---|---|
| 1 | ~~Mesure des ventes dans Google Ads~~ **Signal reçu le 24 déc.** : « Purchase » est passé de « Mauvaise configuration » à « En attente de conversions » après la commande #1003. Preuve complète à la première vente venue d'une annonce | — | fait | — |
| 2 | ~~E-mails Klaviyo~~ **FAIT le 24 déc.** : 6 flows en « Live » (Échantillon 1 et 2 à 4, Papier peint 1 et 2, Abandon de panier, Bienvenue), 10 tests reçus et relus | Claude Chrome | fait | — |
| 3 | **Test réel des e-mails** : commande #1003 payée à 15 h 59 et expédiée à 16 h 04 le 24 déc. Le test sur #1002 n'avait rien déclenché dans Klaviyo | toi | 24 déc. | tu as reçu de MURELLE, sans action manuelle, « Votre échantillon MURELLE est validé » puis « Votre échantillon est en route, et voici vos 9,90 € » |
| 4 | **E-mails Shopify de #1002** : regarder ta boîte personnelle (reçu de 18 h 21, expédition de 18 h 48) | toi | 24 déc. | ils sont en boîte principale, pas en spam |
| 5 | **Ton agent, par écrit** : délais entre le 30 déc. et le 3 janv. (fermeture, jours fériés), numéro de suivi à chaque colis | toi | avant le 28 déc. | il confirme impression + livraison en 3 à 5 jours ouvrés sur cette période. Sinon : lancer le 2 janvier |
| 6 | **Coût réel par m²** livré (Signature et Adhésive) | toi | avant le 28 déc. | je recalcule le seuil de rentabilité et le plafond d'enchère |
| 7 | **Merchant Center** : 26 produits « Approuvé », les 16 nouvelles images de salon affichées, livraison 3 à 5 jours | toi + Claude Chrome (je fais le prompt) | 26-28 déc. | 0 produit refusé, 0 avertissement |
| 8 | **Mots-clés négatifs** : exporter les termes de recherche du 7 au 28 déc. | toi + Claude Chrome (je fais le prompt) | 28 déc. | plus aucun clic hors sujet dans la liste |
| 9 | **Structure de la campagne** : groupes A (0,50 €), B (0,35 €), C (0,20 €), CPC manuel, 30 €/jour | toi + Claude Chrome (je fais le prompt) | 29 déc. | campagne prête, en pause, vérifiée par moi sur le compte rendu |
| 10 | **Parcours d'achat sur téléphone** : fiche, dimensions, panier, paiement (sans payer) | toi | 29 déc. | aucune erreur, prix correct, délai 3 à 5 jours affiché partout |
| 11 | **Nouvelle fiche produit dans Clarity** | moi (prompt) | 29-30 déc. | au moins 8 % des visiteurs touchent Largeur ou Hauteur (4 % avant) |
| 13 | **Shopify Payments** : identité du représentant « Impossible de vérifier » et numéro fiscal (SPI) manquant. Paiements Cartes Bancaires et PayPal suspendus le 22 janv. si rien n'est fait. Détail : `AUDIT-SHOPIFY-PAYMENTS-2026-12-24.md`. À faire à la main dans l'admin | toi | cette semaine | bloc Représentant en « Terminé », bandeau du 22 janvier disparu |
| 12 | **Ta marche à suivre pour la 1re commande** : transmettre à l'agent, marquer « traité » avec le numéro de suivi, envoyer le plan de pose sous 24 h | toi | avant le 30 déc. | tu sais faire les 3 étapes sans chercher |

## Le jour du lancement (30 déc.)

1. Activer la campagne le matin.
2. Plafond de perte : 0 vente après 300 € dépensés = pause et point avec moi.
3. Lire contact@murelle.fr et WhatsApp chaque jour : 5 e-mails invitent le client à répondre.
4. Ne rien modifier dans la campagne pendant 7 jours, sauf mots-clés négatifs.

## Non bloquant (peut attendre janvier)

- Demande d'avis Judge.me (partie B du prompt e-mails).
- Réponses rapides et relances WhatsApp : `whatsapp/`.
- Vidéo Muse : `ads-video/`. Inutile pour Google Shopping.
- Annuler et rembourser la commande #1002, une fois les tests d'e-mails finis.
- Remise de bienvenue remise à -10 % (MURELLE10) à la demande de l'utilisateur le 25 déc. : ne pas désactiver ce code. Appliquer le prompt `emails/klaviyo/PROMPT-claude-chrome-klaviyo-remise-10-2026-12-25.md`.
- Décider du code -20 % en cas de retard de livraison.
- Hervé (pièce humide), la cliente Composition : relances.
- Remplacer l'image de Composition, retirer « Accueil » du menu, PayPal 4x.

## Ce qui reste incertain

- État réel de Klaviyo : inconnu tant que le compte rendu du prompt n'est pas revenu.
- La conversion Google Ads était en « Mauvaise configuration » le 9 déc. : c'est le point le plus risqué. Sans mesure des ventes, impossible de piloter les enchères.
- Lancer le 30 déc. tombe sur la semaine du Nouvel An : si l'agent ferme, la promesse « 3 à 5 jours ouvrés » devient fausse (risque Merchant Center). Le point 5 tranche.

## Contrôle Google Ads avant lancement

Prompt en lecture seule : `PROMPT-claude-chrome-google-ads-controle-avant-lancement-2026-12-24.md` (santé du compte, conversions, réglages de la campagne, produits, termes de recherche, mots-clés négatifs). Son compte rendu sert à écrire les deux prompts du 30 : structure A/B/C en CPC manuel et liste de mots-clés négatifs.

## Après le contrôle du 24 décembre (`CONTROLE-GOOGLE-ADS-2026-12-24.md`)

- ~~Mots-clés négatifs~~ **FAIT le 24 déc.** : liste « MURELLE – négatifs sûrs » passée de 65 à 115 mots, Shopping 1 toujours « Éligible ».
- Jour du lancement : `PROMPT-claude-chrome-google-ads-lancement-2027-01-01.md` (CPC manuel, groupes A/B/C, 30 €/jour).
- Avoir Google Ads « 400 € dépensés, 400 € offerts » : relever la date limite et la dépense déjà comptée (Facturation > Promotions).
- Ajouter un moyen de paiement de secours (Facturation > Modes de paiement).
- Le 29 déc. : mesurer le taux d'ajout au panier du 25 au 29 (hors tests) avant de passer à 30 €/jour.

## Emailing au 24 décembre au soir

- 15 e-mails automatiques sur 15 en place (14 Klaviyo en « Live », 1 Judge.me).
- Prouvés sur une vraie commande : Échantillon 1 et 2 (#1003).
- À corriger : authentification du domaine murelle.fr pour l'envoi (Klaviyo, Shopify, DMARC chez OVH) ; l'e-mail « validé » n'arrive pas en boîte de réception Gmail.
- À trancher : demande d'avis Judge.me envoyée aussi aux acheteurs d'échantillon (exclusion réservée à l'offre payante) ; doublon du code entre l'e-mail d'expédition Shopify et l'e-mail Klaviyo « en route ».
- Rembourser les commandes test #1002 et #1003 dans l'admin Shopify.

## État au 28 décembre (matin)

- **Domaine murelle.fr : validé selon toute vraisemblance le 28 déc.** (l'opération « ContactControlCorrect », en erreur le 27, n'apparaît plus dans les opérations en cours OVH ; pas d'e-mail de confirmation reçu). Rappel du problème : OVH demande de valider l'adresse e-mail du titulaire (règle NIS2) **avant le jeudi 31 décembre 2026**, sinon le domaine est suspendu : site et e-mails coupés. E-mail reçu le 27 déc. à 9 h 07 dans la boîte de la boutique, « Action requise | Validation de votre e-mail ». À faire par l'utilisateur.
- Agent : aucune confirmation écrite connue pour le 30 déc. au 3 janv. Sans confirmation le 29 au soir, lancer le lundi 4 janvier.
- Fenêtre -10 % : toujours 0 formulaire publié dans Klaviyo. Prompt prêt.
- Contrôle Merchant Center, termes de recherche et Clarity : `PROMPT-claude-chrome-audit-complet-2026-12-28.md`.
- Mesure du 25 au 27 déc. (hors tests) : 77 visites, 1 ajout au panier (1,3 %), 0 paiement commencé. Du 17 au 22 : 0 sur 192. Échantillon trop petit pour conclure.
- #1002 remboursée. #1003 (9,90 €) reste à rembourser.
- Déjà vérifié par Claude le 28 déc. : thème en ligne correct, fiche Jardin des Brumes sur mobile (320 × 250 = 360 € Signature, 424 € Adhésive, photo qui s'ouvre et se ferme, 0 erreur JavaScript), livraison France 0 € en 3 à 5 jours ouvrés, 0 paiement abandonné depuis le 24. Fenêtre cookies non affichée dans le navigateur de test : à voir dans Chrome.
- Visites venues de Google : du 7 au 22 déc., 310 visites et 2 ajouts au panier ; du 24 au 28, 90 visites et 1 ajout. Sur mobile seul : 2 sur 271, puis 0 sur 83.

## État au 29 décembre (soir), lancement le vendredi 1er janvier

- Bloquant : réponse écrite de l'agent (travail du 1er au 8 janvier, 3 à 5 jours ouvrés, prix livré au m²) ; contrôle OVH avant le 31 (aucun e-mail de confirmation reçu) ; essai réel de la bulle -10 % sur téléphone.
- À faire cette semaine : Shopify Payments (suspension le 22 janvier) ; moyen de paiement de secours Google Ads.
- Trouvé : la date de livraison du panier compte les jours fériés comme ouvrés (`assets/murelle-delivery-estimate.js`). Le 29 déc., elle annonce « entre le 1er et le 5 janvier » au lieu du 4 au 6. **Corrigé et en ligne le 29 déc.** (thème 212812104020, `theme/livraison-jours-feries/`).
- Vérifié : site en ligne, domaine enregistré jusqu'en nov. 2029, MURELLE10 actif jusqu'au 31 mars 2027, aucune commande depuis #1003.
- Vendredi matin : `PROMPT-claude-chrome-google-ads-lancement-2027-01-01.md`.
- **Domaine murelle.fr : réglé, preuve officielle.** Registre AFNIC (RDAP, lu le 29 déc.) : contact titulaire « reachable : YES » par e-mail et « eligibility : OK », validés par OVH le 28 déc. à 8 h 12 UTC. Contrôle OVH du 29 déc. : aucune opération en cours, aucune alerte, expiration nov. 2029, facture payée. Reste : aucun moyen de paiement par défaut chez OVH (à ajouter avant l'échéance, non urgent).

## Impôts (29 décembre)

- **À envoyer avant le jeudi 31 décembre 2026 : déclaration initiale de CFE, formulaire 1447-C-SD**, au service des impôts des entreprises. Obligatoire pour une micro-entreprise créée en 2026, même à domicile ; 0 € à payer l'année de création. Sources : entreprendre.service-public.gouv.fr/vosdroits/F23999, impots.gouv.fr (échéance PRO 31/12/2026).
- Pas encore de numéro fiscal (première déclaration jamais faite) : le demander au centre des finances publiques, au guichet ou par la rubrique Contact d'impots.gouv.fr. En attendant, essayer Shopify Payments sans remplir le SPI (champ vide non signalé en erreur).
- CFE : formulaire 2026 rempli (fichier remis à l'utilisateur, hors dépôt). Envoi prévu le 29 déc. au soir en **lettre recommandée en ligne** (laposte.fr) au SIE de Cergy, car l'utilisateur n'est pas en France du 30 décembre au 5 janvier (PC avec lui). À confirmer : preuve de dépôt reçue.
- CFE, 31 déc. 13 h 10 : l'utilisateur déclare avoir payé la lettre recommandée en ligne. **Fait** : preuve de dépôt vue, datée du 31/12/2026 à 13 h 10, R1 avec avis de réception, SIE Val d'Oise Ouest (Cergy). Deux envois au même destinataire figurent sur la preuve (doublon probable). Reste : avis de réception, et confirmation que Cergy est le bon service.
