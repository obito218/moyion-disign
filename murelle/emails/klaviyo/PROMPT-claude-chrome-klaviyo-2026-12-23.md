# Prompt Claude Chrome : e-mails Klaviyo prêts pour le lancement des pubs

À lancer dans Chrome, connecté à Klaviyo (compte MURELLE).

```
Tu es dans Klaviyo, compte de la boutique MURELLE (murelle.fr). Objectif : que les e-mails MURELLE soient prêts avant le lancement des publicités.

RÈGLES
- Fais uniquement ce qui est listé ci-dessous. Ne supprime rien. N'envoie aucune campagne.
- Ne modifie pas le contenu des flows « MURELLE – Abandon de panier » et « MURELLE – Bienvenue » : tu les contrôles seulement.
- Les e-mails de test partent uniquement à l'adresse du propriétaire du compte Klaviyo.
- Ne réactive pas l'ancien « Welcome Flow » en anglais.
- Si une page demande une connexion, un captcha, un paiement ou un changement de forfait, arrête-toi et dis-le.

ÉTAPE 1 – État des lieux (lecture)
a) Flows : pour chaque flow, relève nom, statut (Live, Manual, Draft), déclencheur, filtres, nombre d'e-mails et statut de chaque e-mail, nombre de destinataires sur 30 jours.
b) Intégrations > Shopify : statut de la connexion et date de la dernière synchronisation.
c) Analytics > Metrics : date du dernier événement « Placed Order », « Started Checkout » et « Fulfilled Order ». La commande #1002 du 23/12/2026 doit apparaître dans « Placed Order ».

ÉTAPE 2 – Mettre à jour 2 modèles
Ouvre ces deux adresses dans un nouvel onglet et copie tout le code affiché, du premier au dernier caractère :
- Commande confirmée : https://raw.githubusercontent.com/obito218/moyion-disign/9530dd8ee0bdd7677d90dfa645c63e6175f59d4b/murelle/emails/klaviyo/templates/05-commande-confirmee.html
- Commande expédiée : https://raw.githubusercontent.com/obito218/moyion-disign/9530dd8ee0bdd7677d90dfa645c63e6175f59d4b/murelle/emails/klaviyo/templates/06-commande-expediee.html
Dans Klaviyo > Contenu > Modèles, ouvre le modèle existant « Commande confirmée », remplace tout son code HTML par le nouveau, enregistre. Fais pareil pour « Expédition ».
Si un modèle est introuvable ou non modifiable, crée-le en « HTML personnalisé » sous le nom « MURELLE – Commande confirmée » ou « MURELLE – Commande expédiée ».
Contrôle : le modèle Commande confirmée contient le titre « Votre plan de pose personnalisé » et le bouton « ENVOYER MA PHOTO SUR WHATSAPP ».

ÉTAPE 3 – Flow « MURELLE – Commande confirmée »
- Crée un flow à partir de zéro. Nom : « MURELLE – Commande confirmée ».
- Déclencheur : métrique « Placed Order » (Shopify).
- Filtre du déclencheur : « Items » ne contient pas « Échantillon MURELLE » (les commandes d'échantillon ne reçoivent pas cet e-mail).
- Une seule action : un e-mail, sans délai, avec le modèle Commande confirmée.
- Objet : Votre commande MURELLE est confirmée.
- Texte d'aperçu : Merci. Envoyez-nous une photo de votre mur pour recevoir votre plan de pose offert.
- Nom d'expéditeur : MURELLE. Adresse d'expédition : la même que dans le flow « MURELLE – Abandon de panier ». Adresse de réponse : contact@murelle.fr.
- Smart Sending : désactivé. Ne demande pas le statut « transactionnel ».
- Aperçu et test : choisis l'événement « Placed Order » le plus récent (commande #1002). Vérifie : numéro de commande affiché, nom du produit, image, prix en euros, adresse de l'entreprise en pied de page, lien de désinscription, aucun code visible du type {{ ... }} ou {% ... %}, aucun message d'erreur.
- Si seul le prix s'affiche mal, remplace dans le code de cet e-mail « {% currency_format item.line_price|floatformat:2 %} » par « {{ item.line_price|floatformat:2 }} € », puis refais l'aperçu.
- Envoie un e-mail de test au propriétaire du compte.
- Si l'aperçu est correct : passe l'e-mail et le flow en « Live ». Sinon : laisse tout en « Draft » et décris précisément ce qui ne va pas.

ÉTAPE 4 – Flow « MURELLE – Commande expédiée »
- Crée un flow à partir de zéro. Nom : « MURELLE – Commande expédiée ».
- Déclencheur : métrique « Fulfilled Order » (Shopify). Même filtre : « Items » ne contient pas « Échantillon MURELLE ».
- Une seule action : un e-mail, sans délai, avec le modèle Commande expédiée.
- Objet : Votre commande MURELLE est en route !
- Texte d'aperçu : Votre colis a été expédié. Suivez sa livraison.
- Même expéditeur, même adresse de réponse, Smart Sending désactivé.
- Aperçu et test : s'il existe un événement « Fulfilled Order », utilise le plus récent et vérifie le transporteur, le numéro de suivi et le bouton « SUIVRE MON COLIS » (note l'adresse exacte du lien). Envoie un test au propriétaire du compte.
- Passe en « Live » seulement si le numéro de suivi ET le lien de suivi s'affichent correctement avec un vrai événement. Dans tous les autres cas (aucun événement, suivi vide, erreur), laisse le flow en « Draft » et dis pourquoi.

ÉTAPE 5 – Contrôle du flow « MURELLE – Abandon de panier » (lecture)
Ouvre le premier e-mail > Aperçu et test, avec l'événement « Started Checkout » le plus récent. Relève : le lien du bouton (adresse exacte), le nom du produit, la ligne « Surface facturée », le prix, la présence de code visible ou d'erreur. Ne modifie rien.
Relève aussi le filtre du flow et les délais entre les 3 e-mails.

ÉTAPE 6 – Contrôle du flow « MURELLE – Bienvenue » (lecture)
Relève : statut, déclencheur, code de réduction affiché dans l'e-mail (attendu : MURELLE5, -5 %), nombre de destinataires. Ne modifie rien.

COMPTE RENDU, en français
COMPTE RENDU – Klaviyo MURELLE – date et heure
1) Tableau des flows : nom | statut | déclencheur | filtres | e-mails | destinataires 30 j
2) Intégration Shopify et dates des derniers événements
3) Modèles mis à jour : oui / non, pour chacun
4) Flow Commande confirmée : réglages, résultat de l'aperçu ligne par ligne, test envoyé oui / non, statut final
5) Flow Commande expédiée : réglages, résultat de l'aperçu, statut final et raison
6) Abandon de panier : ce que montre l'aperçu, filtre, délais
7) Bienvenue : statut, code affiché
8) Tout ce que tu as modifié, et tout ce que tu n'as pas pu faire
```
