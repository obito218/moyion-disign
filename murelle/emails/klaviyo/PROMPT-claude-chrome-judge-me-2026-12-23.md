# Prompt Claude Chrome : e-mail 7 (demande d'avis) dans Judge.me

À lancer dans Chrome, connecté à l'admin Shopify de MURELLE.

```
Tu es dans l'admin Shopify de la boutique MURELLE (cdskau-zu), application Judge.me Reviews. Objectif : régler la demande d'avis automatique, qui est le 7e e-mail après une commande de papier peint.

RÈGLES
- Ne change rien d'autre dans Shopify. Ne passe à aucune offre payante et n'accepte aucun essai gratuit de l'offre payante. N'active aucun coupon ni aucune récompense.
- Si une page demande un paiement, un captcha ou une connexion, arrête-toi et dis-le.
- N'envoie aucune demande d'avis à des clients : le seul envoi autorisé est un e-mail de test à l'adresse du propriétaire.
- Si une option demandée n'existe pas dans l'offre actuelle, ne cherche pas à la contourner : note-le.

ÉTAPE 1 – État des lieux (lecture)
Relève : l'offre Judge.me (gratuite ou payante), si les demandes d'avis automatiques sont activées, le délai actuel et son point de départ (commande, expédition ou livraison), l'objet et le texte actuels, si les rappels sont activés, combien de demandes sont déjà programmées et pour quelles commandes.

ÉTAPE 2 – Réglages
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
- S'il existe des demandes déjà programmées pour les commandes test #1001, #1002 et #1003, annule-les si c'est possible. Sinon, dis-le.

ÉTAPE 3 – Test
Envoie un e-mail de test au propriétaire et décris ce qu'il affiche : objet, texte, bouton, logo.

COMPTE RENDU, en français
1) Offre et état avant ton passage
2) Chaque réglage : fait / impossible, avec la raison
3) Ce que montre l'e-mail de test
4) Tout ce que tu as modifié
```
