# Prompt Claude Chrome : finir Klaviyo (suite du 23 décembre)

Constat du 24 déc. (boîte de la boutique) : les tests des 4 e-mails Échantillon et des 2 premiers e-mails Papier peint sont arrivés le 23 déc. entre 19 h 43 et 20 h 24 (heure de Paris), bien rendus. Aucun test des e-mails 3 à 6 (expédition) n'est arrivé : le second flow n'a pas été testé, peut-être pas créé.

```
Tu es dans Klaviyo, compte de la boutique MURELLE. Une première session a déjà fait une partie du travail hier. Ta mission : dire où on en est, puis finir. Fais court et avance étape par étape.

RÈGLES
- Ne supprime rien. N'envoie aucune campagne. Les tests partent uniquement à l'adresse du propriétaire du compte.
- Ne recrée pas ce qui existe déjà. Si une page demande une connexion, un captcha ou un paiement, arrête-toi et dis-le.

ÉTAPE 1 – Où en est-on (lecture)
Liste tous les flows : nom, statut du flow (Live, Manual, Draft), déclencheur, filtres, et pour chaque e-mail son nom et son statut.
Liste les modèles dont le nom commence par « MURELLE PP ».

ÉTAPE 2 – Flow « MURELLE – Papier peint 2. Expédition »
S'il existe déjà : ne le recrée pas, passe à la vérification ci-dessous.
S'il n'existe pas, crée-le :
- Déclencheur : métrique « Fulfilled Order ». Filtre du déclencheur : « Items » ne contient pas « Échantillon MURELLE ».
- E-mail 3, sans délai : modèle « MURELLE PP3 – Expédiée ». Objet : Votre commande MURELLE est expédiée. Texte d'aperçu : Votre colis est parti. Suivez sa livraison.
- Délai 2 jours, e-mail 4 : modèle « MURELLE PP4 – En route ». Objet : Votre colis MURELLE est en route. Texte d'aperçu : Petit point sur votre commande.
- Délai 2 jours, e-mail 5 : modèle « MURELLE PP5 – Arrive bientôt ». Objet : Votre colis MURELLE arrive bientôt. Texte d'aperçu : Nous suivons sa livraison de près.
- Délai 2 jours, e-mail 6 : modèle « MURELLE PP6 – Bien arrivé ». Objet : Votre colis MURELLE est-il bien arrivé ? Texte d'aperçu : Merci pour votre confiance. Tout pour la pose est ici.
- Pour chaque e-mail : expéditeur MURELLE, réponse à contact@murelle.fr, Smart Sending désactivé.
Si un modèle PP3 à PP6 manque, crée-le en « HTML personnalisé » à partir de l'adresse correspondante (ouvre-la, copie tout le code) :
PP3 : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/06-commande-expediee.html
PP4 : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/08-colis-en-route.html
PP5 : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/09-colis-bientot-la.html
PP6 : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/10-colis-arrive.html
Vérification : aperçu des 4 e-mails avec l'événement « Fulfilled Order » de la commande #1002. Aucun code visible du type {{ ... }} ou {% ... %}, aucune erreur. Sans numéro de suivi, l'e-mail 3 doit afficher « Le numéro de suivi n'est pas encore disponible ». Envoie un test de chaque e-mail.
Statuts : e-mails 4, 5 et 6 en « Live » si l'aperçu est correct. E-mail 3 en « Live » seulement si, dans les données de l'événement « Fulfilled Order » de #1002, les champs tracking_number et tracking_url existent (même vides) ; sinon laisse-le en « Draft » et dis-le. Passe le flow en « Live ».

ÉTAPE 3 – Statuts des autres flows
Pour « Échantillon – 1. Validé », « Échantillon – 2 à 4. Expédié » et « MURELLE – Papier peint 1. Commande » : si le flow ou un de ses e-mails n'est pas en « Live », dis lequel et pourquoi, et passe-le en « Live » si son aperçu est correct et si son filtre « Items » est en place.

ÉTAPE 4 – Relance de panier (lecture seule)
Flow « MURELLE – Abandon de panier » : relève son filtre. Contient-il une condition du type « Placed Order zéro fois depuis le début de ce flow » ? Un e-mail « Votre sélection vous attend toujours 🌿 » est parti au propriétaire le 23 décembre vers 20 h 01 : dans l'activité du flow ou du profil, dis si c'était un test ou un vrai envoi, et quel événement l'a déclenché. Ne modifie rien.

COMPTE RENDU, en français, court
1) Tableau des flows : nom | statut | e-mails et statut de chacun
2) Flow Expédition : existait ou créé, aperçus, tests envoyés, statut de l'e-mail 3 et pourquoi
3) Ce que tu as passé en « Live », ce qui reste en « Draft » et pourquoi
4) Relance de panier : filtre relevé, test ou vrai envoi
5) Ce que tu n'as pas pu faire
```
