# Prompt Claude Chrome : emailing MURELLE complet dans Klaviyo

Version 4 (23 déc. 2026) : séquence papier peint en 6 e-mails Klaviyo (le 7e est envoyé par Judge.me, voir `PROMPT-claude-chrome-judge-me-2026-12-23.md`), flows échantillon, contrôles.
Structure complète : `murelle/emails/STRUCTURE-EMAILING.md`.

```
Tu es dans Klaviyo, compte de la boutique MURELLE (murelle.fr). Objectif : mettre en ligne tous les e-mails automatiques MURELLE avant le lancement des publicités.

RÈGLES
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

COMPTE RENDU, en français
COMPTE RENDU – Klaviyo MURELLE – date et heure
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
```
