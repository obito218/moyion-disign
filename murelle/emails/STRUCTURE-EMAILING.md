# Structure de l'emailing MURELLE (validée le 23 décembre 2026, lancement des pubs prévu le 30)

15 e-mails automatiques, 4 séries. Vouvoiement partout. Réponses sur contact@murelle.fr (boîte lue).
Choix de l'utilisateur le 23 déc. : 7 e-mails post-achat « méthode exacte » pour le papier peint ; suivi fourni pour chaque colis ; départ du colis 1 à 2 jours après la commande ; avis recueillis par Judge.me.

| Série | N° | Déclencheur | Délai | Condition | Objet | Outil | Source |
|---|---|---|---|---|---|---|---|
| Bienvenue | 1 | Inscription à la lettre | 0 | abonné | Bienvenue dans l'univers MURELLE. (code MURELLE5) | Klaviyo | `klaviyo/templates/04` |
| Panier | 1 | Paiement commencé | 1 h | pas de commande | Votre sélection vous attend toujours 🌿 | Klaviyo | `01` |
| Panier | 2 | | 24 h | pas de commande | Votre projet déco est toujours là 🤍 | Klaviyo | `02` |
| Panier | 3 | | 48 h | pas de commande | Une dernière visite avant de vous décider ? | Klaviyo | `03` |
| Échantillon | 1 | Commande d'échantillon | 0 | | Votre échantillon MURELLE est validé | Klaviyo | `emails/echantillon/1` |
| Échantillon | 2 | Échantillon expédié | 0 | | Votre échantillon est en route, et voici vos 9,90 € | Klaviyo | `2` |
| Échantillon | 3 | | à relever | | Votre échantillon arrive : comment bien l'observer | Klaviyo | `3` |
| Échantillon | 4 | | à relever | | Alors, ce rendu ? | Klaviyo | `4` |
| Papier peint | 1 | Commande payée | 0 | | Votre commande MURELLE est bien reçue | Klaviyo | `05` |
| Papier peint | 2 | Commande payée | + 24 h | pas encore expédiée | Votre commande MURELLE est en préparation | Klaviyo | `07` |
| Papier peint | 3 | Colis expédié | 0 | | Votre commande MURELLE est expédiée | Klaviyo | `06` |
| Papier peint | 4 | Colis expédié | + 2 j | pas encore livré (si Klaviyo le sait) | Votre colis MURELLE est en route | Klaviyo | `08` |
| Papier peint | 5 | Colis expédié | + 4 j | pas encore livré (si Klaviyo le sait) | Votre colis MURELLE arrive bientôt | Klaviyo | `09` |
| Papier peint | 6 | Colis expédié | + 6 j | | Votre colis MURELLE est-il bien arrivé ? | Klaviyo | `10` |
| Papier peint | 7 | Colis expédié | + 11 j | | Alors, votre panoramique MURELLE vous plaît ? | Judge.me | `judge-me-demande-avis.md` |

## Écarts assumés avec la méthode EcomLife
- Délais resserrés : la méthode vise 13 à 17 jours de livraison (J+5, J+10). MURELLE annonce 3 à 5 jours ouvrés, d'où départ + 2 j et + 4 j.
- E-mail 6 : aucune preuve de livraison n'arrive dans Klaviyo tant qu'aucun colis réel n'est parti (événement « Delivered Shipment » de Shopify, selon le transporteur). L'e-mail part donc au temps écoulé et pose la question au lieu d'affirmer. Il sert aussi de filet en cas de retard.
- Code -20 % en cas de retard : non mis en place. Décision de prix à prendre par l'utilisateur ; sans preuve de livraison, il ne peut pas être automatique.
- E-mail 7 envoyé par Judge.me (lien d'avis rattaché à la commande, photo possible). Offre gratuite : délai compté depuis l'expédition.
- La confirmation de commande et la confirmation d'expédition de Shopify continuent de partir (les e-mails échantillon renvoient à celle d'expédition pour le suivi).

## À revoir après les premiers colis réels
- Si « Delivered Shipment » arrive dans Klaviyo : déclencher l'e-mail 6 sur la livraison réelle et annuler 4 et 5 dès la livraison.
- Vérifier le numéro et le lien de suivi dans l'e-mail 3.
- Module d'avis Judge.me absent de la fiche produit (vérifié le 23 déc.) : à ajouter au thème quand les premiers avis existent.
