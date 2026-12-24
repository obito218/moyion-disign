# Suivi des ventes Google Ads : diagnostic du 24 décembre 2026

## Constat dans Google Ads (lecture Claude Chrome, 24 déc. 15 h 30)

« Google Shopping App Purchase », « Begin Checkout », « Add Payment Info » et « Search » : statut « Mauvaise configuration », message « Conversion has never received data ». « Add To Cart » : « En attente de conversions ». « Page View » et « View Item » : actives (326 et 264 conversions du 17 au 23 déc.). Mode Consentement : « Excellent ». Suivi avancé des conversions : non configuré.

## Test fait sur le site (24 déc. vers 15 h 40, navigateur de test, consentement accordé)

La balise AW-18565482779 a envoyé un signal de conversion à chaque étape testée :

| Étape | Événement envoyé à Google | Libellé |
|---|---|---|
| Fiche produit Éden | page_view, view_item | EqyvCL_hs8UdEJuS25RF, cfQSCMLhs8UdEJuS25RF |
| Ajout au panier | add_to_cart | 0oldCLzhs8UdEJuS25RF |
| Page de paiement | begin_checkout | UDXdCLnhs8UdEJuS25RF |
| Achat | non testé (il faut payer) | — |

Limite : le navigateur de test n'est pas en France, le bandeau de cookies ne s'est pas affiché et le consentement était accordé d'office.

## Données Shopify (sessions, 17 au 24 déc.)

Du 17 au 22 déc. : 0 session avec ajout au panier, 0 session arrivée au paiement. Le 23 : 4 ajouts, 1 paiement commencé, 1 achat (commande test #1002). Le 24 : 1 ajout et 1 paiement commencé (le test ci-dessus).

Commande #1002 : visite directe, arrivée par la page panier, carte bancaire via Shopify Payments.

## Lecture

1. Les statuts « Mauvaise configuration » de Begin Checkout et Add Payment Info s'expliquent par l'absence totale de paiements commencés pendant l'incubation, pas par une balise cassée : la balise envoie bien ces événements.
2. La commande #1002 ne pouvait pas compter comme conversion : elle ne venait pas d'un clic sur une annonce. « 0 conversion » est donc normal.
3. Reste inexpliqué : Google dit n'avoir jamais reçu de signal d'achat, alors que #1002 a été payée. Causes possibles : cookies non acceptés lors de l'achat, bloqueur de publicité ou navigation protégée, page de remerciement fermée trop vite, ou délai d'affichage du statut (lecture faite 21 h après).
4. L'événement d'achat lui-même n'est pas prouvé. Confiance qu'il fonctionne : environ 85 %, car il passe par la même balise et le même mécanisme que begin_checkout.

## Pour trancher

- Achat test propre : fenêtre normale de Chrome, sans bloqueur, clic sur « Accepter » dans le bandeau de cookies, paiement par carte, page « Merci » laissée affichée 10 secondes.
- Relire les statuts 24 à 48 h après. Réussi si « Purchase » quitte « Mauvaise configuration » (« Aucune conversion récente » suffit : le signal est reçu).
- Contrôle indépendant : « Add To Cart » et « Begin Checkout » doivent aussi changer de statut après le test du 24 déc.

## Filet de sécurité

Même sans mesure dans Google Ads, chaque vente venue d'une annonce reste identifiable dans Shopify (commande > parcours de conversion : source Google, adresse d'arrivée contenant « gclid »).

## À faire ensuite (non bloquant)

Activer le suivi avancé des conversions dans l'application Google & YouTube de Shopify.
