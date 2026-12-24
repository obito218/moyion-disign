# À faire avant le lancement des publicités (30 décembre 2026)

État au 24 décembre. « Bloquant » = ne pas lancer tant que ce n'est pas fait.

## Bloquant

| # | Quoi | Qui | Quand | Réussi si |
|---|---|---|---|---|
| 1 | **Mesure des ventes dans Google Ads** : lancer le prompt `PROMPT-claude-chrome-verif-conversion-2026-12-24.md` | toi + Claude Chrome | 24 déc. | la conversion « Achat » est en statut Actif et la commande #1002 y apparaît |
| 2 | **E-mails Klaviyo** : lancer la suite `emails/klaviyo/PROMPT-claude-chrome-klaviyo-suite-2026-12-24.md`, puis me coller son compte rendu. Fait le 23 déc. : tests reçus pour les 4 e-mails Échantillon et les e-mails Papier peint 1 et 2. Manque : e-mails 3 à 6 (expédition) et statuts « Live » | toi + Claude Chrome | 24 déc. | 2 flows Échantillon et 2 flows Papier peint en « Live », tests des e-mails 3 à 6 reçus |
| 3 | **Test réel des e-mails** : je relance l'expédition de la commande #1002 | moi, après le point 2 | 24-26 déc. | tu reçois « Votre échantillon est expédié » avec le code MONECHANTILLON |
| 4 | **E-mails Shopify de #1002** : regarder ta boîte personnelle (reçu de 18 h 21, expédition de 18 h 48) | toi | 24 déc. | ils sont en boîte principale, pas en spam |
| 5 | **Ton agent, par écrit** : délais entre le 30 déc. et le 3 janv. (fermeture, jours fériés), numéro de suivi à chaque colis | toi | avant le 28 déc. | il confirme impression + livraison en 3 à 5 jours ouvrés sur cette période. Sinon : lancer le 2 janvier |
| 6 | **Coût réel par m²** livré (Signature et Adhésive) | toi | avant le 28 déc. | je recalcule le seuil de rentabilité et le plafond d'enchère |
| 7 | **Merchant Center** : 26 produits « Approuvé », les 16 nouvelles images de salon affichées, livraison 3 à 5 jours | toi + Claude Chrome (je fais le prompt) | 26-28 déc. | 0 produit refusé, 0 avertissement |
| 8 | **Mots-clés négatifs** : exporter les termes de recherche du 7 au 28 déc. | toi + Claude Chrome (je fais le prompt) | 28 déc. | plus aucun clic hors sujet dans la liste |
| 9 | **Structure de la campagne** : groupes A (0,50 €), B (0,35 €), C (0,20 €), CPC manuel, 30 €/jour | toi + Claude Chrome (je fais le prompt) | 29 déc. | campagne prête, en pause, vérifiée par moi sur le compte rendu |
| 10 | **Parcours d'achat sur téléphone** : fiche, dimensions, panier, paiement (sans payer) | toi | 29 déc. | aucune erreur, prix correct, délai 3 à 5 jours affiché partout |
| 11 | **Nouvelle fiche produit dans Clarity** | moi (prompt) | 29-30 déc. | au moins 8 % des visiteurs touchent Largeur ou Hauteur (4 % avant) |
| 13 | **Versements Shopify** : e-mail reçu le 23 déc., « 30 jours restants — mettez à jour les informations sur votre entreprise pour continuer à percevoir des versements ». Passer par l'admin Shopify > Paramètres > Paiements, pas par le lien de l'e-mail | toi | cette semaine | plus aucune alerte dans Paramètres > Paiements |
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
- Désactiver le code MURELLE10 s'il ne sert pas.
- Décider du code -20 % en cas de retard de livraison.
- Hervé (pièce humide), la cliente Composition : relances.
- Remplacer l'image de Composition, retirer « Accueil » du menu, PayPal 4x.

## Ce qui reste incertain

- État réel de Klaviyo : inconnu tant que le compte rendu du prompt n'est pas revenu.
- La conversion Google Ads était en « Mauvaise configuration » le 9 déc. : c'est le point le plus risqué. Sans mesure des ventes, impossible de piloter les enchères.
- Lancer le 30 déc. tombe sur la semaine du Nouvel An : si l'agent ferme, la promesse « 3 à 5 jours ouvrés » devient fausse (risque Merchant Center). Le point 5 tranche.
