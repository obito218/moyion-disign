# Prompt Claude Chrome : la remise -10 % en bulle à toucher (Klaviyo)

Pourquoi : la fenêtre publiée le 29 déc. s'ouvre seule après 15 s et cache le calculateur et « Calculer mon prix » sur mobile, « Ajouter au panier » sur ordinateur. Maquette : `murelle/maquettes/remise-10-bulle-2026-12-29.png`.
À lancer seulement une fois le thème « MURELLE – 29 déc remise auto » (212779860308) en ligne : c'est lui qui applique MURELLE10 au panier après l'inscription (`assets/murelle-remise.js`). Parcours complet : `murelle/maquettes/remise-10-parcours-2026-12-29.png`.
Réglages publiés avant : bulle CIRCLE, BOTTOM_LEFT, affichée après fermeture, taille 72, marge basse 20 ; délai 15 s ; réaffichage 30 jours.

```
Tu es dans Klaviyo, compte MURELLE, Sign-up forms > « MURELLE – Pop-up -10 % » (UYvbNb). Objectif : la fenêtre ne s'ouvre plus toute seule. Une petite bulle ronde « -10 % » apparaît, et la fenêtre s'ouvre seulement quand le visiteur touche la bulle. Ne touche à rien d'autre. N'envoie aucun e-mail. Si un captcha, un code ou un paiement est demandé, arrête-toi et dis-le.

ÉTAPE 1 – Bulle (Teaser)
Relève d'abord ses réglages actuels. Puis règle :
- Affichage : avant la fenêtre (Display before). Si l'option « avant et après » existe, choisis-la.
- Texte : « -10 % », inchangé. Forme : cercle, inchangée. Couleurs inchangées.
- Position : en bas à droite.
- Taille : 58.
- Marges : bas 92, droite 12.
- Pas de croix sur la bulle.
Si une valeur exacte est refusée, mets la plus proche et note-la.

ÉTAPE 2 – Déclenchement
- Délai : 5 secondes (il s'applique à la bulle).
- Sortie de page et défilement : restent désactivés.
- Le reste ne change pas : réaffichage 30 jours, mobile et ordinateur, profils connus exclus.
Si Klaviyo n'accepte pas que la bulle passe avant la fenêtre, arrête-toi, ne publie rien et dis-le.

ÉTAPE 3 – Écran après l'inscription (celui qui montre MURELLE10)
- Titre « Merci ! » devient : C'est fait, merci !
- Texte sous le titre devient : Votre remise de 10 % s'appliquera automatiquement dans votre panier. Rien à copier. Valable une fois, jusqu'au 31 mars 2027.
- Le code MURELLE10 reste affiché dessous, inchangé.
- Le bouton qui ferme la fenêtre porte le texte : Continuer
- Ne change ni la liste d'inscription, ni la mention de consentement, ni l'écran où l'on saisit l'e-mail.

ÉTAPE 4 – Publier
Publie. Le statut final doit être « Live ».

ÉTAPE 5 – Vérification
Ouvre https://murelle.fr/products/jardin-des-brumes comme une première visite. Attends 30 secondes sans rien toucher : seule la bulle doit apparaître. Touche-la : la fenêtre « -10 % sur votre première commande » s'ouvre. Ferme-la avec la croix, sans t'inscrire.

COMPTE RENDU, en français, court
1) Bulle : réglages avant / après
2) Déclenchement : avant / après
3) Écran après l'inscription : textes avant / après
4) Statut
5) Vérification : bulle vue après combien de secondes, fenêtre ouverte seule ou non, ouverte au toucher ou non
6) Autres modifications : aucune
```
