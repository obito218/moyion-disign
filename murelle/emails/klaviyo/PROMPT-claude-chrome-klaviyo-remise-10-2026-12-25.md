# Prompt Claude Chrome : remettre la remise de bienvenue à -10 % (Klaviyo)

Demande de l'utilisateur du 25 déc. 2026 : « remet le - 10 % vite ». Le code Shopify MURELLE10 est déjà actif (-10 %, une fois par client, jusqu'au 31/03/2027). Reste à changer la fenêtre du site et l'e-mail de bienvenue. Constat du même jour, toujours vrai le 29 déc. : la configuration publique de Klaviyo renvoie 0 formulaire publié. Mis à jour le 29 déc. : délai de 15 s à cause du nouveau bandeau cookies en bas, et un e-mail de test pour contrôler l'authentification du domaine.

```
Tu es dans Klaviyo, compte MURELLE. Objectif : la remise de bienvenue passe de -5 % à -10 %, code MURELLE10, dans la fenêtre du site et dans l'e-mail de bienvenue. Ne touche à rien d'autre. N'envoie aucun e-mail à un client. Si un captcha, un code ou un paiement est demandé, arrête-toi et dis-le.

ÉTAPE 1 – E-mail de bienvenue (à faire en premier)
Flows > « MURELLE – Bienvenue » > ouvre l'e-mail.
- Relève l'objet, le texte d'aperçu et chaque passage avec « 5 % » ou « MURELLE5 ».
- Remplace « 5 % » par « 10 % » et « MURELLE5 » par « MURELLE10 », partout : objet, aperçu, texte, bouton et adresse du lien (si le lien contient discount/MURELLE5, mets discount/MURELLE10).
- Enregistre. Vérifie que le flow et l'e-mail sont en « Live ». S'ils ne le sont pas, passe-les en « Live ».
- Vérifie que l'expéditeur est contact@murelle.fr. Ne le change pas : s'il est différent, note-le.
- Envoie UN e-mail de test (Preview & test) à l'adresse du propriétaire du compte Klaviyo, à personne d'autre.

ÉTAPE 2 – Fenêtre d'inscription du site
Sign-up forms > formulaire « MURELLE – Pop-up -10 % » (identifiant UYvbNb).
- Relève son statut AVANT toute modification (Live, Draft, Unpublished) et ses réglages d'affichage : délai, pages, appareils, fréquence.
- Remplace « -5 % sur votre première commande » par « -10 % sur votre première commande ». Vérifie aussi l'écran de confirmation après inscription : « 5 % » devient « 10 % », « MURELLE5 » devient « MURELLE10 ».
- Garde le format actuel : petite fenêtre en bas de l'écran, avec la croix et la mention de consentement. Ne la passe pas en plein écran.
- Affichage : après 15 secondes sur la page (le site a déjà un bandeau cookies en bas à l'arrivée, les deux ne doivent pas s'ouvrir ensemble). Après fermeture, ne pas la remontrer avant 30 jours. Sur mobile et ordinateur.
- Publie. Le statut final doit être « Live ».

ÉTAPE 3 – Autres endroits
Flow « MURELLE – Abandon de panier » : cherche « 5 % » et « MURELLE5 » dans ses e-mails. Si tu en trouves, ne modifie pas, note-les seulement.

ÉTAPE 4 – Vérification
Ouvre https://murelle.fr en navigation privée, clique sur « Accepter » dans le bandeau cookies, fais défiler pendant 1 minute. La fenêtre doit afficher « -10 % sur votre première commande ». Ne t'inscris pas. Ferme la fenêtre avec la croix.

COMPTE RENDU, en français, court
1) E-mail de bienvenue : objet avant / après, code avant / après, expéditeur, statut, heure de l'e-mail de test
2) Fenêtre : statut avant / après, texte avant / après, réglages d'affichage
3) Abandon de panier : mentions de 5 % trouvées ou non
4) Vérification sur le site : fenêtre vue ou non, texte exact, après combien de secondes
5) Autres modifications : aucune
```
