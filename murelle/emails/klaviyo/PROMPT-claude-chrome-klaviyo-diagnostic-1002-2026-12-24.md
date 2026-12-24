# Prompt Claude Chrome : pourquoi l'e-mail automatique Échantillon n'est pas parti pour #1002 (lecture seule)

Constat du 24 déc. à 15 h 42 : après la seconde expédition de #1002 (15 h 20), l'acheteur a reçu l'e-mail d'expédition de Shopify (15 h 21, boîte principale, avec le code MONECHANTILLON), mais pas l'e-mail Klaviyo « Votre échantillon est en route, et voici vos 9,90 € ».

Hypothèse principale : Klaviyo ne crée qu'un seul événement « Fulfilled Order » par commande. La première expédition date du 23 déc. à 18 h 48, avant la mise en ligne du flow ; la seconde n'aurait pas créé de nouvel événement.

```
Tu es dans Klaviyo, compte de la boutique MURELLE. LECTURE SEULE : ne modifie rien, n'envoie rien, ne change aucun statut.

Contexte : la commande Shopify #1002 (1 « Échantillon MURELLE », 9,90 €) a été expédiée une première fois le 23/12/2026 à 18 h 48, puis l'expédition a été annulée et refaite le 24/12/2026 à 15 h 20 (heure de Paris). Le flow « Échantillon – 2 à 4. Expédié » aurait dû envoyer l'e-mail « Votre échantillon est en route, et voici vos 9,90 € ». L'acheteur ne l'a pas reçu.

ÉTAPE 1 – Le profil
Va dans Audience > Profils. Trouve le profil de l'acheteur de la commande #1002 (cherche par le prénom Ilyan ; s'il y a plusieurs profils, prends celui qui porte un événement « Placed Order » du 23/12/2026). Relève : statut e-mail (abonné, jamais abonné, supprimé/suppressed), et s'il existe deux profils au même nom.

ÉTAPE 2 – Les événements du profil
Dans l'activité du profil, liste tous les événements du 23/12 et du 24/12 avec leur heure : Placed Order, Ordered Product, Fulfilled Order, Fulfilled Partial Order, Cancelled Order, Refunded Order, Checkout Started, Received Email, et tout message « Skipped » ou « Flow ».
Question précise : y a-t-il UN ou DEUX événements « Fulfilled Order » ? À quelles heures ?

ÉTAPE 3 – Le flow
Ouvre « Échantillon – 2 à 4. Expédié ». Relève : date et heure de passage en Live si elles sont visibles, et dans les statistiques des 7 derniers jours pour l'e-mail « Échantillon 2 » : entrés dans le flow, envoyés, ignorés (skipped) avec la raison affichée (Smart Sending, filtre du flow, profil supprimé, etc.).
Fais la même lecture pour « Échantillon – 1. Validé ».

COMPTE RENDU, en français, court
1) Profil : statut e-mail, un ou deux profils
2) Événements des 23 et 24/12, avec les heures ; nombre de « Fulfilled Order »
3) Flows Échantillon 1 et 2 à 4 : heure de mise en Live, entrés / envoyés / ignorés et raison
4) Cause la plus probable en une phrase
5) Modifications faites : aucune
```
