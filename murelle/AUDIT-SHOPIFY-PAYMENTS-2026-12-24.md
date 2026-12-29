# Audit Shopify Payments : lecture du 24 décembre 2026 (vers 17 h 40)

Source : compte rendu Claude Chrome en lecture seule. Aucune donnée personnelle recopiée ici.

## Ce qui est en ordre

- Compte actif, « Réception des versements » en vert, mode test désactivé.
- Entreprise : statut « Terminé » (entreprise individuelle, nom, SIRET, adresse, téléphone renseignés).
- Compte bancaire de versement connecté (Qonto, EUR).
- Moyens de paiement activés : Visa, Mastercard, American Express, Cartes Bancaires, Shop Pay, Apple Pay, Google Pay, PayPal, Klarna.
- Frais constatés : 1,5 % + 0,25 € par paiement (cartes européennes). Rétrofacturations : 0 %.
- Libellé sur le relevé du client : « SP Murelle ».

## Le problème

Bandeau : « Paiements Cartes Bancaires et Portefeuille PayPal suspendus le 22 janvier · 29 jours restants ».

Bloc « Représentant (Dirigeant) » en « Action requise » :
- prénom, nom, date de naissance, adresse personnelle : renseignés mais « Impossible de vérifier » ;
- SPI (numéro fiscal, 13 chiffres) : manquant ;
- pièce d'identité (2 fichiers) et justificatif de domicile (1 fichier) : présents ;
- bouton « Soumettre les informations » : grisé.

Lecture : Shopify n'arrive pas à faire correspondre l'identité saisie avec les pièces fournies, et le numéro fiscal manque. Causes habituelles : nom ou prénoms saisis autrement que sur la pièce d'identité, adresse saisie autrement que sur le justificatif, justificatif au nom d'une autre personne ou trop ancien, photo illisible. Hypothèse (confiance 65 %) : saisir le SPI réactive le bouton et relance la vérification.

Conséquence annoncée si rien n'est fait au 22/01/2027 : les paiements par Cartes Bancaires et PayPal sont suspendus et leurs versements cessent. Visa, Mastercard, Apple Pay et les autres moyens ne sont pas cités dans l'alerte.

## À savoir pour la trésorerie

Versements chaque jour ouvrable, fonds disponibles 7 jours ouvrables après la transaction (9 à 11 jours calendaires). Le fournisseur est payé avant que l'argent du client n'arrive : prévoir l'avance.

## Commandes test

- #1002 : 9,90 € encaissés, frais 0,40 €. Remboursement de 9,90 € lancé le 23 déc., « en attente » (il part quand le solde Shopify Payments le couvre).
- #1003 : 9,90 € encaissés, frais 0,40 €, pas de remboursement.

## Non lu (Chrome déconnecté)

Page Versements (soldes, historique), taxes (TVA, collecte), facturation Shopify, capture des paiements, grille complète des frais.

## À faire par l'utilisateur, à la main (données personnelles)

1. Retrouver le numéro fiscal (SPI, 13 chiffres) : en haut de l'avis d'impôt sur le revenu, ou identifiant de l'espace particulier sur impots.gouv.fr.
2. Paramètres > Paiements > Shopify Payments > bloc Représentant : saisir le SPI ; vérifier que prénom(s), nom, date de naissance et adresse sont écrits exactement comme sur la pièce d'identité et le justificatif de domicile.
3. Si l'adresse ou le nom du justificatif ne correspond pas : importer un justificatif à son nom, de moins de 3 mois (relevé bancaire, facture d'énergie ou d'internet fixe, avis d'impôt).
4. Soumettre. Réussi si le bloc Représentant passe à « Terminé » et si le bandeau du 22 janvier disparaît (délai de vérification : quelques heures à quelques jours).

## Relecture du 29 décembre 2026 (Claude Chrome, lecture seule)

- Bandeau inchangé : Cartes Bancaires et PayPal suspendus le 22 janvier 2027.
- Entreprise « Terminé », banque « Connecté », versements en vert. Aucun versement bloqué.
- Dirigeant « Action requise » : prénom, nom, date de naissance, adresse « Impossible de vérifier ». Shopify précise : si tout est exact et conforme aux pièces, enregistrer sans rien modifier.
- SPI vide, mais sans message d'erreur : il n'est peut-être pas la cause du blocage.
- « Soumettre les informations » grisé, sans raison affichée. Cause probable : cadre « Vérification » pas encore enregistré.
- Pièce d'identité : JPG ou PNG seulement (pas de PDF). Domicile : relevé bancaire ou facture de services publics, JPG, PNG ou PDF.
- Ordre pour l'utilisateur : comparer, saisir le SPI, Enregistrer, contrôler les fichiers, Soumettre.
