# Prompt Claude Chrome unique : emailing MURELLE complet (Klaviyo puis Judge.me)

Remplace les deux prompts séparés du même jour. Structure : `murelle/emails/STRUCTURE-EMAILING.md`.

```
Mission : mettre en ligne tous les e-mails automatiques de la boutique MURELLE (murelle.fr) avant le lancement des publicités. Deux parties, dans cet ordre : PARTIE A dans Klaviyo, PARTIE B dans l'application Judge.me de l'admin Shopify. Si la partie A est bloquée (connexion, captcha, paiement), note où tu t'es arrêté et passe à la partie B.

==================== PARTIE A – KLAVIYO ====================

RÈGLES DE LA PARTIE A
- Fais uniquement ce qui est listé. Ne supprime rien. N'envoie aucune campagne.
- Ne change le texte d'aucun e-mail existant, sauf les 2 modèles à remplacer à l'étape 3.
- Les e-mails de test partent uniquement à l'adresse du propriétaire du compte Klaviyo.
- Ne réactive pas l'ancien « Welcome Flow » en anglais.
- Ne demande le statut « transactionnel » pour aucun e-mail : relève seulement s'il est déjà accordé.
- Si une page demande une connexion, un captcha, un paiement ou un changement de forfait, arrête-toi et dis-le.

CONTEXTE
La commande test #1002 (23/12/2026, 1 « Échantillon MURELLE », 9,90 €) a été passée à 18 h 21 et marquée expédiée à 18 h 48, sans numéro de suivi. Elle sert d'événement réel pour tous les aperçus (« Placed Order » et « Fulfilled Order »).

ÉTAPE 1 – État des lieux (lecture)
a) Flows : pour chacun, relève nom, statut (Live, Manual, Draft), déclencheur, filtres, délais, nombre d'e-mails, statut de chaque e-mail, Smart Sending, statut transactionnel, destinataires sur 30 jours. Donne le nombre total d'e-mails.
b) Contenu > Modèles : liste des modèles.
c) Intégrations > Shopify : statut et dernière synchronisation.
d) Analytics > Metrics : liste des métriques Shopify présentes et date du dernier événement de chacune. Dis si « Delivered Shipment » existe.
e) Ouvre l'événement « Fulfilled Order » de #1002 : relève si le champ « Items » existe, et dans les données détaillées (fulfillments) si les champs tracking_number, tracking_url et tracking_company existent, même vides.
f) GARDE-FOU : s'il existe déjà un flow pour les commandes de papier peint (déclencheur « Placed Order » ou « Fulfilled Order », autre que les 2 flows « Échantillon »), ne fais PAS les étapes 4 et 5. Décris-le en détail et continue avec les étapes 2, 3, 6 et 7.

ÉTAPE 2 – Flows échantillon (déjà construits, à mettre en ligne)
A) Flow « Échantillon – 1. Validé »
- Relève son déclencheur et ses filtres. Si « Items » est disponible, ajoute au filtre du déclencheur : « Items » contient « Échantillon MURELLE ».
- Aperçu avec « Placed Order » de #1002 : prénom, aucun code visible du type {{ ... }} ou {% ... %}, liens, pied de page.
- Envoie un test au propriétaire du compte. Si l'aperçu est correct : passe l'e-mail ET le flow en « Live ».
B) Flow « Échantillon – 2 à 4. Expédié »
- Ajoute au filtre du déclencheur : « Items » contient « Échantillon MURELLE », en gardant le filtre existant sur « $value ». Si « Items » n'est pas proposé, laisse le flow en « Draft » et dis-le.
- Aperçu des 3 e-mails avec « Fulfilled Order » de #1002. L'e-mail 2 doit afficher le code MONECHANTILLON et « 9,90 € ».
- Relève les délais entre les e-mails 2, 3 et 4, et tout filtre du type « peut recevoir le marketing par e-mail » (ne le retire pas, signale-le).
- Envoie un test de l'e-mail 2. Si filtre ajouté et aperçus corrects : passe les 3 e-mails ET le flow en « Live ».

ÉTAPE 3 – Les 6 modèles de la séquence papier peint
Pour chaque adresse ci-dessous : ouvre-la dans un nouvel onglet, copie tout le code du premier au dernier caractère, puis dans Klaviyo > Contenu > Modèles crée un modèle « HTML personnalisé » avec le nom indiqué et colle le code. Pour PP1 et PP3, si les modèles « Commande confirmée » et « Expédition » existent déjà, remplace leur code et renomme-les au lieu d'en créer de nouveaux.
- « MURELLE PP1 – Commande reçue » : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/05-commande-confirmee.html
- « MURELLE PP2 – En préparation » : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/07-commande-preparation.html
- « MURELLE PP3 – Expédiée » : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/06-commande-expediee.html
- « MURELLE PP4 – En route » : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/08-colis-en-route.html
- « MURELLE PP5 – Arrive bientôt » : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/09-colis-bientot-la.html
- « MURELLE PP6 – Bien arrivé » : https://raw.githubusercontent.com/obito218/moyion-disign/e720cd79cf2fddbc6fd75b6461beabb6413d348d/murelle/emails/klaviyo/templates/10-colis-arrive.html

RÉGLAGES COMMUNS aux e-mails des étapes 4 et 5
Nom d'expéditeur : MURELLE. Adresse d'expédition : la même que dans le flow « MURELLE – Abandon de panier ». Adresse de réponse : contact@murelle.fr. Smart Sending : désactivé. Aucun filtre de consentement marketing.

ÉTAPE 4 – Flow « MURELLE – Papier peint 1. Commande »
- Crée un flow à partir de zéro. Déclencheur : métrique « Placed Order ». Filtre du déclencheur : « Items » ne contient pas « Échantillon MURELLE ».
- E-mail 1, sans délai : modèle PP1. Objet : Votre commande MURELLE est bien reçue. Texte d'aperçu : Merci. Envoyez-nous une photo de votre mur pour recevoir votre plan de pose offert.
- Délai : 1 jour.
- Séparation conditionnelle : « Fulfilled Order » zéro fois depuis le début de ce flow. Branche OUI : e-mail 2, modèle PP2. Objet : Votre commande MURELLE est en préparation. Texte d'aperçu : Votre panoramique est en cours d'impression, à vos dimensions. Branche NON : rien.
- Aperçu des 2 e-mails avec « Placed Order » de #1002 (c'est un échantillon : seul l'affichage compte) : numéro de commande, nom du produit, image, prix en euros, adresse de l'entreprise, lien de désinscription, aucun code visible, aucune erreur.
- Si seul le prix s'affiche mal, remplace dans le code de l'e-mail « {% currency_format item.line_price|floatformat:2 %} » par « {{ item.line_price|floatformat:2 }} € », puis refais l'aperçu.
- Envoie un test de chaque e-mail. Si les aperçus sont corrects : passe les 2 e-mails et le flow en « Live ». Sinon : « Draft », et décris ce qui ne va pas.

ÉTAPE 5 – Flow « MURELLE – Papier peint 2. Expédition »
- Crée un flow à partir de zéro. Déclencheur : métrique « Fulfilled Order ». Filtre du déclencheur : « Items » ne contient pas « Échantillon MURELLE ».
- E-mail 3, sans délai : modèle PP3. Objet : Votre commande MURELLE est expédiée. Texte d'aperçu : Votre colis est parti. Suivez sa livraison.
- Délai 2 jours, puis e-mail 4 : modèle PP4. Objet : Votre colis MURELLE est en route. Texte d'aperçu : Petit point sur votre commande.
- Délai 2 jours, puis e-mail 5 : modèle PP5. Objet : Votre colis MURELLE arrive bientôt. Texte d'aperçu : Nous suivons sa livraison de près.
- Délai 2 jours, puis e-mail 6 : modèle PP6. Objet : Votre colis MURELLE est-il bien arrivé ? Texte d'aperçu : Merci pour votre confiance. Tout pour la pose est ici.
- Seulement si la métrique « Delivered Shipment » existe : ajoute avant l'e-mail 4 et avant l'e-mail 5 une séparation conditionnelle « Delivered Shipment » zéro fois depuis le début de ce flow (branche OUI : l'e-mail ; branche NON : passer à la suite). Si elle n'existe pas, ne mets aucune condition et signale-le.
- Aperçu des 4 e-mails avec « Fulfilled Order » de #1002 : sans numéro de suivi, l'e-mail 3 doit afficher « Le numéro de suivi n'est pas encore disponible » et les boutons « SUIVRE MON COLIS » doivent être absents. Aucun code visible, aucune erreur.
- Envoie un test de chaque e-mail.
- Statuts : e-mails 4, 5 et 6 en « Live » si leurs aperçus sont corrects. E-mail 3 en « Live » seulement si l'étape 1 e) a confirmé que les champs tracking_number et tracking_url existent dans l'événement ; sinon laisse l'e-mail 3 en « Draft » et dis-le. Passe le flow en « Live ».

ÉTAPE 6 – Contrôle du flow « MURELLE – Abandon de panier » (lecture)
Premier e-mail > Aperçu avec le « Started Checkout » le plus récent. Relève : adresse exacte du lien du bouton, nom du produit, ligne « Surface facturée », prix, code visible ou erreur. Ne modifie rien.

ÉTAPE 7 – Contrôle du flow « MURELLE – Bienvenue » (lecture)
Relève : statut, déclencheur, code affiché (attendu : MURELLE5, -5 %), destinataires. Ne modifie rien.

==================== PARTIE B – JUDGE.ME ====================
Ouvre l'admin Shopify de la boutique MURELLE (cdskau-zu) > Applications > Judge.me Reviews. Objectif : régler la demande d'avis automatique, qui est le 7e e-mail après une commande de papier peint.

RÈGLES DE LA PARTIE B
- Ne change rien d'autre dans Shopify. Ne passe à aucune offre payante. N'active aucun coupon ni aucune récompense.
- N'envoie aucune demande d'avis à des clients : le seul envoi autorisé est un e-mail de test à l'adresse du propriétaire.
- Si une option demandée n'existe pas dans l'offre actuelle, ne cherche pas à la contourner : note-le.

ÉTAPE B1 – État des lieux (lecture)
Relève : l'offre Judge.me (gratuite ou payante), si les demandes d'avis automatiques sont activées, le délai actuel et son point de départ (commande, expédition ou livraison), l'objet et le texte actuels, si les rappels sont activés, combien de demandes sont déjà programmées et pour quelles commandes.

ÉTAPE B2 – Réglages
- Demandes d'avis automatiques : activées.
- Envoi : 11 jours après l'expédition (fulfillment).
- Langue : français.
- Objet : Alors, votre panoramique MURELLE vous plaît ?
- Texte du message (garde les variables déjà présentes dans le modèle pour le prénom, le produit et le bouton d'avis ; remplace seulement le texte) :
Bonjour,
Cela fait quelques jours que vous avez reçu votre papier peint panoramique. Alors, qu'en pensez-vous ?
Votre avis, même en une phrase, aide les prochains clients à choisir. Si votre mur est posé, ajoutez une photo : c'est elle qui parle le mieux.
Un souci avec votre commande ? Répondez à cet e-mail avant de laisser votre avis : nous trouvons une solution avec vous.
Merci pour votre confiance,
L'équipe MURELLE
- Demande de photo : activée si l'option existe.
- Nom d'expéditeur : MURELLE. Adresse de réponse : contact@murelle.fr, si le réglage existe.
- Produit « Échantillon MURELLE » : exclus-le des demandes d'avis si l'option existe. Sinon, dis-le.
- S'il existe une demande déjà programmée pour la commande test #1002, annule-la si c'est possible. Sinon, dis-le.

ÉTAPE B3 – Test
Envoie un e-mail de test au propriétaire et décris ce qu'il affiche : objet, texte, bouton, logo.

==================== COMPTE RENDU FINAL, en français ====================
COMPTE RENDU – E-mails MURELLE – date et heure

PARTIE A – KLAVIYO
1) Tableau des flows après ton passage : nom | statut | déclencheur | filtres | e-mails et statut de chacun | délais | destinataires 30 j. Nombre total d'e-mails.
2) Métriques Shopify présentes, « Delivered Shipment » oui / non, champs relevés dans « Fulfilled Order » de #1002
3) Échantillon – 1. Validé : aperçu, test, statut final
4) Échantillon – 2 à 4. Expédié : filtre ajouté oui / non, aperçus, délais, statut final
5) Modèles créés ou remplacés : oui / non pour chacun des 6
6) Papier peint 1. Commande : aperçus ligne par ligne, tests, statut final
7) Papier peint 2. Expédition : aperçus, conditions ajoutées oui / non, statut de chaque e-mail
8) Abandon de panier : ce que montre l'aperçu
9) Bienvenue : statut, code affiché
10) Tout ce que tu as modifié, et tout ce que tu n'as pas pu faire

PARTIE B – JUDGE.ME
11) Offre Judge.me et état avant ton passage
12) Chaque réglage : fait / impossible, avec la raison
13) Ce que montre l'e-mail de test (objet, texte, bouton, logo, mise en page)
14) Tout ce que tu as modifié dans Judge.me
```
