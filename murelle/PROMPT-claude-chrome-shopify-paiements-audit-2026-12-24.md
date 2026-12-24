# Prompt Claude Chrome : audit de Shopify Payments (lecture seule)

Contexte : e-mail Shopify du 23 déc. 2026, « 30 jours restants — Mettez à jour les informations sur votre entreprise pour continuer à percevoir des versements pour les commandes réglées avec Cartes Bancaires et PayPal Wallet ». Le connecteur Shopify de Claude n'a pas le droit de lire le compte de paiement : seul l'admin le montre. Toujours passer par l'admin, jamais par le lien d'un e-mail.

```
Tu es dans l'admin Shopify de la boutique MURELLE (cdskau-zu). LECTURE SEULE : ne modifie rien, ne remplis aucun formulaire, n'envoie aucun document, ne clique sur aucun bouton Enregistrer, Envoyer, Vérifier, Activer, Désactiver, Rembourser ou Mettre à jour. Tu peux ouvrir des pages et lire. Si une page demande un mot de passe, un code, un captcha ou une pièce d'identité, arrête-toi et dis-le.

CONFIDENTIALITÉ : ne recopie jamais un numéro complet. IBAN : les 4 derniers caractères seulement. SIRET, numéro de TVA, date de naissance, adresse personnelle, numéro de pièce d'identité : écris seulement « renseigné » ou « manquant ».

ÉTAPE 1 – Alertes
a) Page d'accueil de l'admin et cloche de notifications : recopie mot pour mot toute alerte liée aux paiements, aux versements, à la vérification ou aux informations de l'entreprise, avec sa date limite.
b) Paramètres > Paiements (adresse : admin.shopify.com/store/cdskau-zu/settings/payments) : recopie mot pour mot tout bandeau ou message en haut de la page et dans le bloc Shopify Payments.

ÉTAPE 2 – Ce que Shopify demande
S'il y a une alerte du type « Mettez à jour les informations sur votre entreprise » ou « Action requise » : ouvre-la SANS rien remplir ni envoyer. Liste précisément chaque information ou document demandé (par exemple : type d'entreprise, SIRET, représentant légal, justificatif d'identité, justificatif d'adresse, activité, site web), ce qui est déjà renseigné et ce qui manque, la date limite, et ce qui se passe si rien n'est fait (texte exact). Puis referme sans enregistrer.

ÉTAPE 3 – Compte Shopify Payments
Dans Paramètres > Paiements > Shopify Payments > Gérer, relève :
- statut du compte (actif, en cours de vérification, restreint, versements suspendus)
- mode test : activé ou désactivé
- informations sur l'entreprise : type (entreprise individuelle, société…), nom légal affiché, SIRET et TVA (« renseigné » ou « manquant »), secteur ou description d'activité
- représentant ou propriétaire : identité vérifiée ou non
- compte bancaire de versement : banque, pays, devise, 4 derniers caractères de l'IBAN, statut
- calendrier des versements (quotidien, hebdomadaire…) et délai de versement
- libellé affiché sur le relevé bancaire du client
- moyens de paiement activés (Visa, Mastercard, Cartes Bancaires, American Express, Shop Pay, Apple Pay, Google Pay, Bancontact, iDEAL, Klarna, etc.) et, pour chacun, activé ou non
- taux de frais affichés par type de carte
- capture des paiements : automatique ou manuelle
- prévention de la fraude : réglages AVS et cryptogramme (CVV)
- notifications de versement : adresse renseignée ou non

ÉTAPE 4 – Autres moyens de paiement
Toujours dans Paramètres > Paiements : PayPal (statut, compte Express ou complet, message d'erreur éventuel), autres prestataires ou moyens de paiement supplémentaires, moyens de paiement manuels. Pour chacun : activé ou non, alerte éventuelle.

ÉTAPE 5 – Versements
Finances > Versements (ou Paramètres > Paiements > Voir les versements) : solde disponible, solde en attente, date et montant du prochain versement, liste des 10 derniers versements (date, montant, statut), et tout versement « en échec » ou « suspendu » avec la raison.

ÉTAPE 6 – Commandes test
Ouvre les commandes #1002 et #1003. Pour chacune : statut du paiement, montant encaissé, frais, remboursement en cours ou effectué (montant, statut, date). Ne rembourse rien.

ÉTAPE 7 – Informations générales
Paramètres > Général (ou « Détails de la boutique ») : nom légal de l'entreprise (affiché tel quel), adresse de facturation (« renseignée » ou « manquante », ville et pays seulement), e-mail de contact de la boutique, devise.
Paramètres > Taxes et droits de douane : pays d'enregistrement, numéro de TVA (« renseigné » ou « manquant »), collecte de la TVA activée ou non pour la France.
Paramètres > Forfait : forfait actuel et statut de la facturation Shopify (moyen de paiement « renseigné » ou « manquant », facture impayée ou non).

COMPTE RENDU, en français, court
COMPTE RENDU – Shopify Payments – MURELLE – date et heure
1) Alertes, mot pour mot, avec les dates limites
2) Ce que Shopify demande : liste des éléments, renseigné ou manquant, conséquence annoncée
3) Compte Shopify Payments : une ligne par réglage
4) PayPal et autres moyens de paiement
5) Versements : soldes, prochain versement, 10 derniers, échecs
6) Commandes #1002 et #1003
7) Informations générales, taxes, forfait
8) Ce que tu n'as pas pu lire, et pourquoi
9) Modifications faites : aucune
```
