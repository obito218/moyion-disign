# E-mails Klaviyo MURELLE — compte rendu (3 décembre 2026)

## 1. Analyse de l'intégration

- L'application **Klaviyo: Email Marketing & SMS** est installée sur la boutique Shopify, et le script Klaviyo est chargé sur murelle.fr (bloc d'application « klaviyo-onsite-embed »).
- **Aucun accès au compte Klaviyo depuis la session** : je n'ai pas vu les flows ni les modèles existants. Je n'ai donc rien créé, modifié, activé ni supprimé dans Klaviyo, et aucun e-mail n'est parti.
- La quantité d'une ligne de panier MURELLE correspond aux **m² facturés** (vérifié dans le thème, snippet `murelle-cart-line`). Les modèles affichent donc « Surface facturée : X m² ».

## 2. E-mails créés (`templates/`)

| N° | Fichier | Objet | Bouton | Image |
|---|---|---|---|---|
| 1 | `01-panier-rappel-1.html` | Votre sélection vous attend toujours 🌿 | RETROUVER MON PANIER | 02 |
| 2 | `02-panier-rappel-2.html` | Votre projet déco est toujours là 🤍 | REPRENDRE MA COMMANDE | 03 |
| 3 | `03-panier-rappel-3.html` | Une dernière visite avant de vous décider ? | RETROUVER MA SÉLECTION | 04 |
| 4 | `04-bienvenue.html` | Bienvenue dans l'univers MURELLE. | DÉCOUVRIR NOS COLLECTIONS | 01 |
| 5 | `05-commande-confirmee.html` | Votre commande MURELLE est confirmée. | aucun (contact) | 05 |
| 6 | `06-commande-expediee.html` | Votre commande MURELLE est en route ! | SUIVRE MON COLIS (seulement si un lien de suivi existe) | 06 |

Structure commune : logo, image d'ambiance pleine largeur, petit libellé, titre en Playfair Display, texte court, un seul bouton (vert forêt #343C32), bloc de réassurance beige, pied de page vert forêt avec contact, adresse de l'entreprise et lien de désinscription. Largeur 600 px, en tableaux, styles en ligne, une colonne sur mobile.

Contenu volontairement absent : aucun code promo, aucune livraison gratuite, aucun délai de livraison, aucun compte à rebours, aucun avis, aucun numéro de suivi inventé. La réassurance n'utilise que des faits affichés sur le site : impression à vos dimensions, prix au m² affiché avant l'ajout au panier, paiement sécurisé Shopify.

Pour régénérer après une modification : `python3 build.py`.

## 3. Images utilisées

Les images sont hébergées sur le CDN Shopify (Contenu > Fichiers), en JPEG de 1 200 px de large. Leur contenu n'a pas été modifié et aucun texte n'a été ajouté. Les originaux WebP sont dans `murelle/assets/murelle-email/originaux/`.

| Image | Usage | URL |
|---|---|---|
| 01 | Bienvenue, formulaire d'inscription | https://cdn.shopify.com/s/files/1/0997/5863/7396/files/murelle-email-01-bienvenue.jpg |
| 02 | Panier, rappel 1 | …/murelle-email-02-panier-rappel-1.jpg |
| 03 | Panier, rappel 2 | …/murelle-email-03-panier-rappel-2.jpg |
| 04 | Panier, rappel 3 | …/murelle-email-04-panier-rappel-3.jpg |
| 05 | Confirmation, préparation | …/murelle-email-05-commande-preparation.jpg |
| 06 | Expédition, suivi | …/murelle-email-06-livraison-suivi.jpg |

⚠️ **Les images 02 et 03 sont le même fichier** (empreinte identique). Les rappels 1 et 2 montrent donc la même photo. Envoie une autre image pour le rappel 2 si tu veux deux visuels différents.

## 4. Automatisations à configurer dans Klaviyo (en brouillon, statut « Manual » ou « Draft »)

### A. Abandon de panier
- **Déclencheur :** métrique Shopify « Started Checkout » (paiement commencé).
- **Filtres du flow :**
  - « Placed Order » zéro fois depuis le début du flow : c'est la condition d'arrêt après achat, vérifiée avant chaque e-mail.
  - « Has not been in this flow in the last 7 days », pour éviter de relancer plusieurs fois la même personne.
- **Filtre de profil :** « Can receive email marketing » (consentement marketing). Ce filtre réduit le nombre de relances. Je le recommande, mais l'usage sans consentement d'une relance de panier dépend de ton information à la collecte. Confiance moyenne : à valider selon ta politique de confidentialité.
- **Séquence :** attente 1 h → e-mail 1 ; attente 23 h → e-mail 2 (24 h) ; attente 24 h → e-mail 3 (48 h).
- **Réglages de chaque e-mail :** Smart Sending activé ; expéditeur « MURELLE » ; adresse de réponse `contact@murelle.fr` (l'e-mail 3 invite à répondre).

### B. Bienvenue
- **Déclencheur :** « Added to List », sur la liste où arrivent les inscrits à la newsletter. Cette liste se règle dans Klaviyo > Intégrations > Shopify > « Sync email subscribers to… », et c'est aussi la liste du formulaire Klaviyo.
- **Filtre de profil :** « Can receive email marketing ».
- **Séquence :** e-mail 4 envoyé immédiatement.
- **Formulaire d'inscription (à créer dans Klaviyo > Formulaires) :** image 01, titre « La lettre MURELLE », texte « Recevez nos nouveaux motifs par e-mail. », case de consentement explicite, pas de réduction. Affichage discret : en pied de page, ou une fenêtre qui apparaît après défilement et qui sur mobile ne couvre pas le contenu. Ce point compte pour Google.

### C. Post-achat (pas de doublon)
- Shopify envoie déjà la **confirmation de commande**, qui ne peut pas être désactivée, et la **confirmation d'expédition**, à chaque expédition avec notification.
- **Recommandation :** n'active pas les e-mails 5 et 6 dans Klaviyo, sinon le client reçoit chaque message en double. Garde les notifications Shopify, et donne-leur l'identité MURELLE dans Shopify > Paramètres > Notifications > Personnaliser les modèles d'e-mail : logo, couleur d'accent #343C32.
- Les modèles 5 et 6 restent en réserve. Ils ne serviront que si tu choisis Klaviyo pour l'expédition (désactiver alors l'e-mail d'expédition Shopify) ou pour un message de suivi distinct, par exemple « Votre panoramique est en fabrication » envoyé 1 jour après la commande. Dans ce cas, déclencheur « Placed Order » ou « Fulfilled Order », à valider sur un événement réel avant toute activation.

## 5. Variables Klaviyo utilisées (à vérifier dans l'aperçu de Klaviyo)

| Variable | Où | Confiance |
|---|---|---|
| `{{ event.extra.checkout_url }}` | e-mails 1–3, lien de récupération du panier | bonne |
| `{% for item in event.extra.line_items %}`, `item.product.title`, `item.product.images.0.src`, `item.variant_title`, `item.quantity`, `item.line_price` | e-mails 1–3 et 5, lignes produit | bonne |
| `{% currency_format … %}` | prix en euros | moyenne : si le prix s'affiche mal, remplace par `{{ item.line_price|floatformat:2 }} €` |
| `person.first_name` | salutation (repli « Bonjour, ») | bonne |
| `{{ organization.full_address }}` | adresse du pied de page | bonne, à condition de remplir l'adresse dans Klaviyo > Paramètres > Organisation |
| `{% unsubscribe '…' %}` | désinscription | bonne |
| `event.extra.name` | numéro de commande (e-mail 5) | moyenne |
| `event.extra.fulfillments.0.tracking_number`, `tracking_company`, `tracking_url` | e-mail 6 | **faible** : à contrôler avec un événement « Fulfilled Order » réel. Le bouton et le numéro sont masqués s'ils sont vides, et rien n'est inventé. |

## 6. Ce qui reste à faire (dans Klaviyo)

1. Klaviyo > Modèles > Créer > « HTML personnalisé » : coller chaque fichier de `templates/`.
2. Créer les flows A et B en **brouillon** comme décrit plus haut. Ne supprimer aucun flow existant ; si un flow « Abandoned Cart » existe déjà, le laisser en brouillon pour éviter les doublons.
3. Dans chaque e-mail, ouvrir « Aperçu et test » avec un profil et un événement réels, puis vérifier le lien du panier, les produits, les prix, l'adresse et la désinscription.
4. Envoyer un **e-mail de test** uniquement à ta propre adresse. Ce n'est pas un envoi réel aux clients.
5. Remplir l'adresse de l'entreprise dans Klaviyo (obligatoire pour envoyer).
6. Activer les flows seulement après ton accord.

## 7. Tests effectués

| Test | Résultat |
|---|---|
| Génération des 6 modèles (`build.py`) | OK |
| Aperçus avec données d'exemple : aucune balise Klaviyo restante | OK |
| Mobile 375 px et bureau 700 px : pas de défilement horizontal | OK, 12 captures dans `preview/captures/` |
| Les 7 URL d'images (6 visuels et logo) répondent 200 | OK |
| Variables Klaviyo avec un vrai événement | **Non fait** (pas d'accès à Klaviyo) |
| Rendu dans Gmail, Outlook et Apple Mail | **Non fait**. Outlook sur Windows n'affichera pas Playfair ni Montserrat : repli sur Georgia et Arial, prévu dans le code. |
| Envoi réel | Aucun, comme demandé |

## 8. État réel dans Klaviyo (compte rendu Claude in Chrome, 3 décembre 2026, contrôlé le même jour)

- Modèles importés : Panier 1, 2 et 3, Bienvenue, Commande confirmée (réserve), Expédition (réserve). Un modèle vide « ZZ VIDE » est à supprimer.
- Flow « MURELLE – Abandon de panier » : **actif**, mais **pas encore vérifié sur un vrai panier** (lien, produits, surface, prix). Filtre : abonnés e-mail seulement.
- Flow « MURELLE – Bienvenue » : **actif**. Le modèle a été complété dans Klaviyo par un bloc « code MURELLE10 » qui n'est pas dans `templates/04-bienvenue.html`. **Klaviyo fait foi.**
- Ancien « Welcome Flow » (anglais) : passé en manuel. Ne pas le réactiver.
- Code Shopify **MURELLE10** (vérifié par l'API) : -10 % sur tout, tous les clients, 1 fois par client, non cumulable, du 03/12/2026 au 31/03/2027, aucune utilisation à ce jour.
- Pop-up « MURELLE – Pop-up -10 % » publié. **Sur mobile, il occupe tout l'écran** (390 × 664 px, capture du 3 décembre). Google considère ce format comme un interstitiel intrusif.
- L'adresse de pied de page Klaviyo correspond à celle des mentions légales (vérifié).
- Impact économique si toutes les commandes utilisent MURELLE10 (commande type de 470 €) : marge nette avant pub de 289,05 € à 249,24 €, ROAS de rentabilité de 1,63 à 1,70.

## 9. Passage de la remise de bienvenue de -10 % à -5 % (4 décembre 2026, contrôlé par API et capture mobile)

- Code Shopify **MURELLE5** créé et vérifié par l'API : -5 % sur tout, tous les clients, 1 utilisation par client, non cumulable, du 04/12/2026 au 31/03/2027, 0 utilisation. **MURELLE10** est toujours actif (0 utilisation).
- E-mail de bienvenue (Klaviyo) : « -5 % » et MURELLE5. Aucun destinataire depuis le 3 décembre.
- Formulaire UYvbNb : pop-up plein écran remplacé par un flyout compact, publié. Capture sur murelle.fr (mobile 390 px) : flyout en bas, titre « -5 % sur votre première commande », champ et bouton sur une ligne, mention de consentement, croix ; hauteur du formulaire 153 px sur 664, 185 px avec marges et badge Klaviyo (27,9 %).
- Police du titre : Georgia (Playfair Display indisponible dans Klaviyo sans appel à Google Fonts).
- Nom interne du formulaire et champ caché « Source » : encore « Pop-up -10 % ». Laissés tels quels pour ne pas casser une segmentation.
- Impact économique à -5 % (commande type de 470 €, hypothèse : coût proportionnel à celui calculé à -10 %) : marge nette avant pub ≈ 269,15 € (289,05 € sans code, 249,24 € à -10 %), ROAS de rentabilité ≈ 1,66 (1,63 sans code, 1,70 à -10 %). Confiance moyenne.
- À faire : désactiver MURELLE10 une fois confirmé qu'aucun inscrit réel ne l'a reçu ; vérifier que l'ancien « Welcome Flow » reste en manuel.

## 10. E-mails de commande et d'expédition activés pour le lancement des pubs (23 décembre 2026)

- Demande de l'utilisateur : les 6 e-mails Klaviyo doivent tourner au lancement des pubs (prévu le 30 décembre). La recommandation du § 4.C (ne pas activer 5 et 6) ne tient plus : depuis le 18 décembre le site promet un plan de pose personnalisé et la page « Guide de pose » dit d'envoyer la photo du mur « en répondant à l'e-mail de confirmation ». L'e-mail 5 porte désormais cette demande de photo.
- Modèles 5 et 6 mis à jour dans `build.py` : bloc « Votre plan de pose personnalisé » (bouton WhatsApp, réponse à l'e-mail possible), « livraison offerte, 3 à 5 jours ouvrés », lien vers `/pages/guide-de-pose` à la place du blog. Les modèles 1 à 4 n'ont pas changé.
- Maquette : `preview/captures/maquette-emails-commande-2026-12-23.jpg`.
- Mise en place dans Klaviyo : `PROMPT-claude-chrome-klaviyo-2026-12-23.md` (crée les flows « Commande confirmée » et « Commande expédiée », exclut les commandes d'échantillon, contrôle les flows panier et bienvenue).
- La confirmation de commande Shopify continue de partir (elle ne se désactive pas) : le client reçoit le reçu Shopify et l'e-mail MURELLE.
- L'e-mail d'expédition Klaviyo ne passe en « Live » qu'après contrôle du suivi sur un vrai événement « Fulfilled Order ». Tant que ce n'est pas fait, garder l'e-mail d'expédition Shopify. Une fois Klaviyo validé, désactiver celui de Shopify pour éviter le doublon.
- Commande test #1002 (23 décembre, échantillon, 9,90 €) : sert d'événement réel pour les aperçus Klaviyo.

## 11. Correction du même jour : les flows échantillon existent déjà (23 décembre 2026, soir)

- Les 4 e-mails du flow échantillon (méthode EcomLife : validé, expédié + code, bientôt là, avis avec photo) ont été écrits le 8 décembre. Sources : `emails/echantillon/` à la racine du dépôt. Dans Klaviyo : flows « Échantillon – 1. Validé » et « Échantillon – 2 à 4. Expédié », en brouillon d'après `checklist-mise-en-ligne.md` (état non relu dans Klaviyo le 23 décembre).
- La commande #1002 est une commande d'échantillon : l'e-mail attendu était « Votre échantillon MURELLE est validé », non parti car le flow est en brouillon.
- #1002 marquée expédiée le 23 décembre à 18 h 48 (sans numéro de suivi, notification Shopify envoyée à l'acheteur) : crée l'événement « Fulfilled Order » nécessaire au filtre « Items » du flow B.
- Codes vérifiés par l'API le 23 décembre : MONECHANTILLON, MURELLE5 et MURELLE10 actifs, 0 utilisation.
- Le prompt Claude Chrome (version 2) met en ligne les 2 flows échantillon et le flow « Commande confirmée » (papier peint), et prépare « Commande expédiée » en brouillon.
- « Commande expédiée » (papier peint) reste en brouillon : l'e-mail d'expédition Shopify doit rester actif (les e-mails échantillon y renvoient pour le suivi), donc l'activer ferait deux e-mails d'expédition pour le papier peint. Phrase EcomLife sur le suivi ajoutée au modèle 06.
- Méthode EcomLife (7 e-mails post-achat) appliquée au papier peint : seuls les e-mails 1 (confirmée) et 3 (expédiée) existent. Restent à écrire si voulu : préparation à J+1, colis livré, demande d'avis.
- Inventaire du 23 décembre (dépôt toutes branches + tests reçus dans la boîte de la boutique les 3 et 8 décembre) : 10 e-mails écrits, soit panier 3, bienvenue 1, commande 2, échantillon 4. Aucune séquence de 7 e-mails trouvée. Le chiffre 7 est celui de la méthode EcomLife (skill `ecomlife-emails-post-achat`). L'état réel de Klaviyo reste à relire (étape 1 du prompt, version 3).

## 12. Emailing restructuré (23 décembre 2026, soir)

- Choix de l'utilisateur : séquence post-achat de 7 e-mails pour le papier peint, méthode EcomLife exacte ; suivi fourni pour chaque colis ; départ 1 à 2 jours après la commande ; avis par Judge.me.
- Structure complète (15 e-mails, 4 séries) : `murelle/emails/STRUCTURE-EMAILING.md`.
- 4 nouveaux modèles : `07-commande-preparation`, `08-colis-en-route`, `09-colis-bientot-la`, `10-colis-arrive`. Modèles 05 et 06 renommés dans leurs objets (« bien reçue », « expédiée »). Maquettes : `preview/captures/maquette-sequence-papier-peint-1-3.jpg` et `-4-6.jpg`.
- E-mail 7 (avis) : texte dans `murelle/emails/judge-me-demande-avis.md`, réglé par `PROMPT-claude-chrome-judge-me-2026-12-23.md`.
- Le prompt Klaviyo est en version 4 (2 flows papier peint : « 1. Commande » avec les e-mails 1 et 2, « 2. Expédition » avec les e-mails 3 à 6).
- Rien n'est modifié dans Klaviyo ni dans Judge.me tant que les prompts ne sont pas lancés.


## 13. État au 24 décembre 2026

Compte rendu Claude Chrome du 24 déc. : 6 flows en « Live » (Échantillon – 1. Validé, Échantillon – 2 à 4. Expédié, MURELLE – Papier peint 1. Commande, MURELLE – Papier peint 2. Expédition, MURELLE – Abandon de panier, MURELLE – Bienvenue). L'ancien « Welcome Flow » anglais reste en Manual. Modèles PP1 à PP6 présents. L'e-mail 3 est en Live : les champs tracking_number et tracking_url existent dans l'événement (vides pour #1002).

Filtres relevés : Échantillon = Items contient « Échantillon MURELLE » ET < 40 € ; Papier peint = Items ne contient pas « Échantillon MURELLE » ; Panier = Placed Order zéro fois depuis le début du flow ET abonné marketing.

Tests reçus dans la boîte de la boutique : 4 Échantillon, PP1, PP2 (23 déc.), PP3 à PP6 (24 déc. à 15 h 10). Relus : aucun code visible.

Test réel : expédition de #1002 annulée puis recréée le 24 déc. à 15 h 20 (heure de Paris) pour déclencher le flow Échantillon – 2 à 4. L'e-mail part à l'adresse personnelle de l'acheteur : réception non vérifiée d'ici.

Reste : Judge.me (e-mail 7) ; lien de suivi non testé avec un vrai numéro ; métrique « Delivered Shipment » non relevée.

## 14. Second test réel, commande #1003 (24 décembre 2026)

Le test sur #1002 n'a rien déclenché dans Klaviyo : l'acheteur a reçu l'e-mail d'expédition de Shopify (15 h 21, boîte principale, avec le code), aucun e-mail Klaviyo. Hypothèse : un seul événement « Fulfilled Order » par commande, et #1002 avait été expédiée avant la mise en ligne des flows.

Commande #1003 : échantillon 9,90 €, payée le 24 déc. à 15 h 59 (heure de Paris), fenêtre de navigation privée Chrome, cookies acceptés, Apple Pay. Expédiée le 24 déc. à 16 h 04 avec notification au client.

Attendu dans la boîte de l'acheteur, envoyé par contact@murelle.fr : « Votre échantillon MURELLE est validé » (vers 16 h 00), puis « Votre échantillon est en route, et voici vos 9,90 € » (vers 16 h 05). Réception à confirmer par l'utilisateur.

Résultat du test #1003 (captures de l'utilisateur, 16 h 09) : reçus en boîte principale la confirmation Shopify, l'e-mail d'expédition Shopify (16 h 04) et l'e-mail Klaviyo automatique « Votre échantillon est en route » avec le code. Le flow « Échantillon – 2 à 4. Expédié » est donc prouvé de bout en bout. Non reçu à 16 h 09 : « Votre échantillon MURELLE est validé » (flow « Échantillon – 1. Validé »). Diagnostic : `PROMPT-claude-chrome-klaviyo-diagnostic-1003-2026-12-24.md`.

Remarques : l'e-mail Shopify d'expédition et l'e-mail Klaviyo « en route » arrivent à quelques minutes d'écart et portent tous deux le code (doublon à trancher). Le produit « Échantillon MURELLE » n'a pas d'image : la confirmation Shopify affiche une vignette vide.

## 15. Diagnostic Klaviyo de #1003 et authentification du domaine (24 décembre 2026)

Compte rendu Claude Chrome (lecture seule) : pour #1003, Klaviyo a envoyé « Votre échantillon MURELLE est validé » à 16 h 00 (livré, non ouvert) et « Votre échantillon est en route » à 16 h 06 (ouvert à 16 h 11). Aucun envoi ignoré. Smart Sending désactivé sur les 10 e-mails de commande. Le flow « Échantillon – 1. Validé » avait déjà envoyé le même e-mail le 23 déc. à 18 h 23 pour #1002 : 2 envois, 0 ouverture. Les deux flows Échantillon sont donc prouvés de bout en bout côté Klaviyo.

Reste : où Gmail range l'e-mail « validé » (pas en boîte de réception d'après les captures).

DNS de murelle.fr relevé le 24 déc. : SPF `v=spf1 include:mx.ovh.com -all` (OVH seul), aucun enregistrement DMARC, aucune clé DKIM Klaviyo trouvée sur les sélecteurs courants (kl, kl2) ni sur les sous-domaines courants (send, em, mail, email, klaviyo, news, kl). Shopify envoie depuis store+…@t.shopifyemail.com, signe que le domaine n'est pas authentifié non plus côté Shopify. Lecture : Klaviyo envoie « de la part de » contact@murelle.fr sans alignement du domaine, ce qui fragilise le placement en boîte de réception. À confirmer par « mailed-by / signed-by » dans Gmail.

À faire : domaine d'envoi dédié dans Klaviyo, authentification de l'expéditeur dans Shopify, enregistrement DMARC en p=none.

## 16. Judge.me, e-mail 7 (24 décembre 2026)

Compte rendu Claude Chrome : offre gratuite ; demandes d'avis automatiques activées, 11 jours après l'expédition, en français ; objet et texte conformes à `emails/judge-me-demande-avis.md` ; photos et vidéos demandées ; aucun rappel. Tout était déjà en place avant ce passage. Demandes des commandes test #1001, #1002 et #1003 ignorées : 0 programmée.

Limite de l'offre gratuite : impossible d'exclure le produit « Échantillon MURELLE ». Un acheteur d'échantillon recevra donc, 11 jours après l'expédition, la demande d'avis rédigée pour un panoramique.

E-mail de test : Judge.me indique l'avoir envoyé, sans afficher l'adresse. Il n'est pas arrivé dans la boîte de la boutique lue par le connecteur ; réception à confirmer. Adresse d'envoi : requests+murelle.fr@judge.me. Mise en page : logo MURELLE, titre « Dites-nous ce que vous pensez », 5 étoiles cliquables au lieu d'un bouton.

Les 15 e-mails de `STRUCTURE-EMAILING.md` sont en place.

## 17. Retour de la remise de bienvenue à -10 % (25 décembre 2026)

Demandé par l'utilisateur. Code Shopify MURELLE10 déjà actif. À appliquer dans Klaviyo (fenêtre UYvbNb et e-mail de bienvenue) avec `PROMPT-claude-chrome-klaviyo-remise-10-2026-12-25.md`. **Pas encore appliqué** tant que le compte rendu n'est pas revenu. MURELLE5 reste actif pour les personnes qui l'auraient reçu.

Constat du 25 décembre : la fenêtre ne s'affiche pas sur la fiche produit (test mobile, une quarantaine de secondes) et la configuration publique de Klaviyo renvoie 0 formulaire publié. Elle est probablement dépubliée ; à confirmer dans Klaviyo.
