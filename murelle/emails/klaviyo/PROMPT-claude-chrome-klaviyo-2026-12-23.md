# Prompt Claude Chrome : tous les e-mails Klaviyo en ligne avant le lancement des pubs

Version 3 (23 déc. 2026, soir) : inclut les 2 flows échantillon du 8 décembre (méthode EcomLife), le décompte de tous les e-mails et un garde-fou si un flow post-achat existe déjà.
À lancer dans Chrome, connecté à Klaviyo (compte MURELLE).

```
Tu es dans Klaviyo, compte de la boutique MURELLE (murelle.fr). Objectif : que tous les e-mails automatiques MURELLE soient en ligne et contrôlés avant le lancement des publicités.

RÈGLES
- Fais uniquement ce qui est listé. Ne supprime rien. N'envoie aucune campagne.
- Ne change le texte d'aucun e-mail existant, sauf les 2 modèles de l'étape 3.
- Les e-mails de test partent uniquement à l'adresse du propriétaire du compte Klaviyo.
- Ne réactive pas l'ancien « Welcome Flow » en anglais.
- Ne demande le statut « transactionnel » pour aucun e-mail : relève seulement s'il est déjà accordé.
- Si une page demande une connexion, un captcha, un paiement ou un changement de forfait, arrête-toi et dis-le.

CONTEXTE
La commande test #1002 (23/12/2026, 1 « Échantillon MURELLE », 9,90 €) a été passée à 18 h 21 et marquée expédiée à 18 h 48, sans numéro de suivi. Elle doit apparaître dans les métriques « Placed Order » et « Fulfilled Order ». Elle sert d'événement réel pour tous les aperçus.

ÉTAPE 1 – État des lieux (lecture)
a) Flows : pour chaque flow, relève nom, statut (Live, Manual, Draft), déclencheur, filtres du déclencheur, filtres de profil, délais, nombre d'e-mails, statut de chaque e-mail, Smart Sending oui / non, statut transactionnel oui / non, destinataires sur 30 jours.
b) Intégrations > Shopify : statut et date de la dernière synchronisation.
c) Analytics > Metrics : date du dernier événement « Placed Order », « Started Checkout » et « Fulfilled Order ». Confirme que la commande #1002 y est.
d) Ouvre l'événement « Fulfilled Order » de #1002 et relève les noms exacts des champs disponibles : « Items », « $value », et dans les données détaillées de l'expédition (fulfillments) les champs de suivi (tracking_number, tracking_url, tracking_company), même vides.
e) Compte tous les e-mails de tous les flows et donne le total. Cherche en particulier une séquence « post-achat » de 7 e-mails (commande reçue, en préparation, expédiée, en route, arrive bientôt, livrée, avis), dans les flows ET dans Contenu > Modèles.
f) GARDE-FOU : s'il existe déjà un flow pour les commandes de papier peint (déclencheur « Placed Order » ou « Fulfilled Order », autre que les 2 flows « Échantillon »), ne fais PAS les étapes 4 et 5. Décris ce flow en détail (e-mails, objets, délais, statuts) et continue avec les étapes 2, 3, 6 et 7.

ÉTAPE 2 – Flows échantillon (déjà construits, à mettre en ligne)
A) Flow « Échantillon – 1. Validé »
- Relève son déclencheur et ses filtres. Si le champ « Items » est disponible, ajoute au filtre du déclencheur : « Items » contient « Échantillon MURELLE ».
- Aperçu avec l'événement « Placed Order » de #1002 : prénom, aucun code visible du type {{ ... }} ou {% ... %}, liens du bouton et de WhatsApp, pied de page.
- Envoie un e-mail de test au propriétaire du compte.
- Si l'aperçu est correct : passe l'e-mail ET le flow en « Live ».

B) Flow « Échantillon – 2 à 4. Expédié »
- Ajoute au filtre du déclencheur : « Items » contient « Échantillon MURELLE », en gardant le filtre existant sur « $value ». Si « Items » n'est pas proposé, laisse le flow en « Draft » et dis-le.
- Aperçu de chacun des 3 e-mails avec l'événement « Fulfilled Order » de #1002. L'e-mail 2 doit afficher le code MONECHANTILLON et « 9,90 € ».
- Relève les délais entre les e-mails 2, 3 et 4.
- Relève s'il existe un filtre du type « peut recevoir le marketing par e-mail » : un client non inscrit à la newsletter doit recevoir l'e-mail 2 (il contient son code). S'il existe un tel filtre devant l'e-mail 2, ne le retire pas : signale-le.
- Envoie un test de l'e-mail 2 au propriétaire du compte.
- Si filtre ajouté et aperçus corrects : passe les 3 e-mails ET le flow en « Live ».

ÉTAPE 3 – Mettre à jour 2 modèles (commande de papier peint)
Ouvre ces deux adresses dans un nouvel onglet et copie tout le code affiché, du premier au dernier caractère :
- Commande confirmée : https://raw.githubusercontent.com/obito218/moyion-disign/1f9c971f7351c0ca03bbed1b69c4d3ad97e36edf/murelle/emails/klaviyo/templates/05-commande-confirmee.html
- Commande expédiée : https://raw.githubusercontent.com/obito218/moyion-disign/1f9c971f7351c0ca03bbed1b69c4d3ad97e36edf/murelle/emails/klaviyo/templates/06-commande-expediee.html
Dans Klaviyo > Contenu > Modèles, ouvre le modèle existant « Commande confirmée », remplace tout son code HTML par le nouveau, enregistre. Fais pareil pour « Expédition ».
Si un modèle est introuvable ou non modifiable, crée-le en « HTML personnalisé » sous le nom « MURELLE – Commande confirmée » ou « MURELLE – Commande expédiée ».
Contrôle : le modèle Commande confirmée contient « Votre plan de pose personnalisé » et le bouton « ENVOYER MA PHOTO SUR WHATSAPP ».

ÉTAPE 4 – Flow « MURELLE – Commande confirmée » (papier peint)
- Crée un flow à partir de zéro. Nom : « MURELLE – Commande confirmée ».
- Déclencheur : métrique « Placed Order » (Shopify).
- Filtre du déclencheur : « Items » ne contient pas « Échantillon MURELLE ».
- Une seule action : un e-mail, sans délai, avec le modèle Commande confirmée.
- Objet : Votre commande MURELLE est confirmée.
- Texte d'aperçu : Merci. Envoyez-nous une photo de votre mur pour recevoir votre plan de pose offert.
- Nom d'expéditeur : MURELLE. Adresse d'expédition : la même que dans le flow « MURELLE – Abandon de panier ». Adresse de réponse : contact@murelle.fr.
- Smart Sending : désactivé.
- Aperçu avec l'événement « Placed Order » de #1002 (c'est un échantillon : seul l'affichage compte). Vérifie : numéro de commande, nom du produit, image, prix en euros, adresse de l'entreprise en pied de page, lien de désinscription, aucun code visible, aucune erreur.
- Si seul le prix s'affiche mal, remplace dans le code de cet e-mail « {% currency_format item.line_price|floatformat:2 %} » par « {{ item.line_price|floatformat:2 }} € », puis refais l'aperçu.
- Envoie un e-mail de test au propriétaire du compte.
- Si l'aperçu est correct : passe l'e-mail et le flow en « Live ». Sinon : laisse en « Draft » et décris ce qui ne va pas.

ÉTAPE 5 – Flow « MURELLE – Commande expédiée » (papier peint) : à préparer, à laisser en « Draft »
- Crée un flow à partir de zéro. Nom : « MURELLE – Commande expédiée ».
- Déclencheur : « Fulfilled Order ». Filtre : « Items » ne contient pas « Échantillon MURELLE ».
- Un e-mail, sans délai, modèle Commande expédiée. Objet : Votre commande MURELLE est en route ! Texte d'aperçu : Votre colis a été expédié. Suivez sa livraison.
- Même expéditeur, même adresse de réponse, Smart Sending désactivé.
- Aperçu avec l'événement « Fulfilled Order » de #1002 : comme il n'a pas de numéro de suivi, l'e-mail doit afficher « Le numéro de suivi n'est pas encore disponible ». Dis si c'est le cas et s'il y a une erreur.
- Laisse l'e-mail et le flow en « Draft ».

ÉTAPE 6 – Contrôle du flow « MURELLE – Abandon de panier » (lecture)
Ouvre le premier e-mail > Aperçu, avec l'événement « Started Checkout » le plus récent. Relève : l'adresse exacte du lien du bouton, le nom du produit, la ligne « Surface facturée », le prix, la présence de code visible ou d'erreur. Ne modifie rien.

ÉTAPE 7 – Contrôle du flow « MURELLE – Bienvenue » (lecture)
Relève : statut, déclencheur, code affiché dans l'e-mail (attendu : MURELLE5, -5 %), destinataires. Ne modifie rien.

COMPTE RENDU, en français
COMPTE RENDU – Klaviyo MURELLE – date et heure
1) Tableau des flows après ton passage : nom | statut | déclencheur | filtres | e-mails | délais | destinataires 30 j, puis le nombre total d'e-mails et la liste des modèles
2) Intégration Shopify, derniers événements, champs relevés dans « Fulfilled Order » de #1002
3) Échantillon – 1. Validé : aperçu, test envoyé, statut final
4) Échantillon – 2 à 4. Expédié : filtre ajouté oui / non, aperçus, délais, filtre marketing, statut final
5) Modèles mis à jour : oui / non pour chacun
6) Commande confirmée : aperçu ligne par ligne, test envoyé, statut final
7) Commande expédiée : aperçu, statut (attendu : Draft)
8) Abandon de panier : ce que montre l'aperçu
9) Bienvenue : statut, code affiché
10) Tout ce que tu as modifié, et tout ce que tu n'as pas pu faire
```
