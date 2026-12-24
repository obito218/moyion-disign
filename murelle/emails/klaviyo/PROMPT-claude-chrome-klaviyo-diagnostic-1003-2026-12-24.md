# Prompt Claude Chrome : pourquoi « Votre échantillon MURELLE est validé » n'est pas arrivé pour #1003 (lecture seule)

Constat du 24 déc. à 16 h 09 : pour la commande #1003 (payée à 15 h 59, expédiée à 16 h 04), l'acheteur a reçu les 2 e-mails Shopify et l'e-mail Klaviyo automatique « Votre échantillon est en route » (flow « Échantillon – 2 à 4. Expédié » : prouvé). L'e-mail Klaviyo « Votre échantillon MURELLE est validé » (flow « Échantillon – 1. Validé ») n'est pas dans la boîte de réception.

```
Tu es dans Klaviyo, compte de la boutique MURELLE. LECTURE SEULE : ne modifie rien, n'envoie rien, ne change aucun statut.

Contexte : la commande Shopify #1003 (1 « Échantillon MURELLE », 9,90 €) a été payée le 24/12/2026 à 15 h 59 et expédiée à 16 h 04 (heure de Paris). L'acheteur a bien reçu l'e-mail automatique « Votre échantillon est en route, et voici vos 9,90 € ». Il n'a PAS reçu « Votre échantillon MURELLE est validé », que le flow « Échantillon – 1. Validé » devait envoyer juste après le paiement.

ÉTAPE 1 – Le profil
Audience > Profils : ouvre le profil de l'acheteur de la commande #1003 (prénom Ilyan, événement « Placed Order » du 24/12/2026 vers 15 h 59). Dans son activité du 24/12, liste avec l'heure exacte : Placed Order, Ordered Product, Fulfilled Order, chaque « Received Email » avec son objet, et chaque ligne « Skipped » ou liée à un flow, avec la raison affichée.

ÉTAPE 2 – Le flow « Échantillon – 1. Validé »
Ouvre le flow. Relève : statut du flow et de l'e-mail, déclencheur, filtres du déclencheur et filtres du flow, présence d'un délai avant l'e-mail, réglage Smart Sending de l'e-mail (activé ou non), réglage « Transactionnel » s'il existe.
Dans les statistiques d'aujourd'hui de l'e-mail : envoyés, ignorés (skipped), en attente (waiting), et la raison de chaque envoi ignoré.

ÉTAPE 3 – Les autres e-mails de commande
Pour chaque e-mail des flows « Échantillon – 2 à 4. Expédié », « MURELLE – Papier peint 1. Commande » et « MURELLE – Papier peint 2. Expédition » : relève seulement si Smart Sending est activé ou non.

COMPTE RENDU, en français, court
1) Activité du profil le 24/12, avec les heures
2) Flow « Échantillon – 1. Validé » : statut, filtres, délai, Smart Sending, envoyés / ignorés / en attente et raison
3) Tableau Smart Sending : e-mail | activé ou non
4) Cause en une phrase, et le réglage exact à changer pour la corriger (sans le changer)
5) Modifications faites : aucune
```
