# Audit complet avant lancement — lecture des comptes rendus (29 déc. 2026)

## Partie 1 : Merchant Center (reçue)

- 26 produits sur 26 approuvés, 0 refusé, 0 alerte. 9 motifs sur 13 en photo de salon, aucune mention « En cours ». Livraison 3 à 5 jours ouvrés gratuite. Prix identiques au site (45 € / 53 €). **Rien de bloquant.**
- « Livraison gratuite dès 49,99 € » : origine probable trouvée dans Shopify. Le profil général a deux tarifs « Standard » à 0 € (0 à 49,99 €, puis dès 50 €), reste de l'ancien tarif à 4,90 €. Sans effet pour le client. Correction proposée : un seul tarif à 0 € sans condition. **Non appliquée, accord à obtenir.**
- Retours : Merchant Center affiche « Nombre inconnu », 0 jour, « Gratuit » ; la politique du site dit pas de retour sauf défaut. À aligner sur « retours non acceptés », après avoir vérifié où la règle est définie.
- Content API : la date d'arrêt annoncée (18 août 2026) est passée et les produits sont toujours approuvés. La migration dépend de l'application Google de Shopify.
- Thème en ligne : bien « 23 déc fiche calculateur » (212343095636), rôle MAIN confirmé.
- Relevé au passage : aucun médiateur de la consommation dans les CGV.

## Partie 2 : Google Ads (reçue)

- Du 7 au 29 déc. : 924 clics, 185,12 €, CPC 0,20 €, 0 vente. Avec 0 vente sur 924 clics, le vrai taux de vente est très probablement sous 0,33 % (borne à 95 %).
- Les 2 « Add To Cart » de la période B sont très probablement de vrais visiteurs : Shopify montre 2 ajouts venus de Google, le 27 déc. (ordinateur, Jungle Nocturne) et le 28 déc. (mobile, Élégance des Brumes). Les commandes test #1002 et #1003 sont en trafic direct, donc non attribuables à une annonce.
- Ajouts au panier selon Google Ads : 1 sur 714 clics avant la nouvelle fiche, 2 sur 210 après. Encourageant, trop peu pour conclure.
- Shopify compte environ une visite Google pour deux clics, avant comme après le 23 déc. Google Ads compte 233 pages vues en B : les pages se chargent. Calculer les taux sur les clics Google Ads.
- Termes de recherche visibles en B : 110 clics sur 130 dans le sujet (12,66 € sur 15,10 €). À exclure : centrakor, koziel, ikea, pinterest, paille japonaise.
- Éden Signature : CTR 1,56 % puis 0,59 % (environ 7 clics). Baisse réelle, cause inconnue. À surveiller.
- Avoir de 400 € : 190,56 € comptés, 209,44 € à dépenser avant le 2 févr. 2027, soit 5,98 €/jour. Au rythme actuel (4,04 €/jour), il est perdu.
- Pas de moyen de paiement de secours.
- Avis : ne pas passer à 30 €/jour le 4 janvier. Proposition : 8 €/jour dès maintenant, puis CPC manuel et hausse quand l'avoir est acquis et que les ajouts au panier atteignent 1 % des clics avec au moins un paiement commencé. **Budget non modifié, accord à obtenir.**

- **Date conseillée pour 30 €/jour (29 déc.)** : décision le lundi 11 janvier 2027, repoussée au 18 si les signaux manquent. Conditions : au moins 1 vraie vente (site ou WhatsApp), environ 7 ajouts au panier depuis le 24 déc. (1 % des clics), délais confirmés par écrit par l'agent, coût au m² connu. Palier à 15 €/jour pendant 7 jours, puis 30 €. L'avoir de 400 € n'est plus une condition : il s'obtient aussi après la hausse, avant le 2 févr.

- **Décision de l'utilisateur (29 déc.)** : attendre le 11 janvier est trop long, lancement à 30 €/jour le 1er janvier ou le 30 déc. Date conseillée entre les deux : vendredi 1er janvier. Prompt : `PROMPT-claude-chrome-google-ads-lancement-2027-01-01.md`. Arrêt si 0 vente après 300 € dépensés depuis le 1er janvier (vers le 11 janvier).

## Partie 3 : Shopify (reçue)

- **Urgent, à la main :** Cartes Bancaires et PayPal toujours suspendus le 22 janvier 2027 (informations de l'entreprise à mettre à jour).
- **E-mails non authentifiés** : ni DMARC, ni enregistrement Shopify ou Klaviyo dans la zone DNS OVH (vérifié). Shopify peut envoyer depuis une adresse de secours. Prompt : `PROMPT-claude-chrome-authentification-emails-2026-12-29.md`.
- Versements : 9,10 € en attente, aucun échec. TVA non collectée : conforme (article 293 B), ne pas activer « Percevoir TVA ».
- Forfait Basic à 1 €/mois jusqu'au 17 février 2027, puis 36 €/mois. 0 facture impayée.
- Applications : ConvertX charge un script sur les fiches ; Trustap Reviews n'en charge aucun et fait doublon avec Judge.me. Utilité à confirmer par l'utilisateur avant toute désinstallation.
- #1003 (9,90 €) toujours à rembourser.

## Parties 4 et 5 : Clarity et fenêtre cookies (reçues)

- Mobile, avant et après la nouvelle fiche : temps actif 20 s puis 19 s, défilement 18,7 % puis 17,4 %, 1,30 puis 1,22 page. **La nouvelle fiche n'a pas changé le comportement sur mobile.** Points en mieux : moins de retours rapides (5,6 % puis 2,4 %), trop peu de sessions pour conclure.
- Jardin des Brumes + Élégance des Brumes, mobile, B : 107 vues, 151 clics, dont 63 sur les cookies (42 %), 47 sur les photos, 5 sur Largeur ou Hauteur (4,7 % des vues au plus, objectif 8 %), 1 sur « Ajouter au panier », 0 sur « Calculer mon prix ».
- WhatsApp à 0 clic : douteux, une demande pour Jardin des Brumes est arrivée le 28 déc. Le clic est peut-être rangé dans « photos » ou « sans nom lisible ».
- La fenêtre cookies centrale cache le titre et le prix, assombrit la page et ne permet pas de refuser en un clic (la CNIL demande que refuser soit aussi simple qu'accepter).
- Erreurs JavaScript : scripts externes, le thème a déjà sa solution de repli. À laisser.
- Proposition : bandeau en bas, sans fond assombri, « Refuser » et « Accepter » identiques. Maquette : `maquettes/cookies-bandeau-bas-2026-12-29.png`. Version 2 demandée par l'utilisateur : « Personnaliser » et « Accepter » seulement, maquette `maquettes/cookies-bandeau-bas-v2-2026-12-29.png`. **En ligne depuis le 29 déc. 2026** (thème 212776649044), accord de l'utilisateur donné sur la maquette. Vérifié sur mobile et ordinateur : Accepter ferme le bandeau et enregistre l'accord, Personnaliser ouvre « Accepter tout / Refuser tout / Enregistrer mes choix », 0 erreur JavaScript. Capture : `maquettes/cookies-bandeau-bas-en-ligne-2026-12-29.png`. Repère pour comparer dans Clarity : moins de 4,7 % des vues touchent aux dimensions avant ce changement.

## Authentification des e-mails (faite le 29 déc.)

12 enregistrements ajoutés chez OVH, tous relus depuis deux résolveurs publics (Cloudflare et Google) : 6 CNAME Shopify, DMARC `p=none`, vérification Klaviyo, sous-domaine `send` confié à Klaviyo. Les anciens (A, www, MX, SPF, Google) sont intacts, site 200. Klaviyo : actif. Shopify : « Propagation en cours », à relire le 30 ou le 31 déc. Contrôlé sur l'e-mail de test de 12 h 54 : SPF, DKIM (send.murelle.fr) et DMARC réussis chez Gmail, arrivé en boîte de réception.

## Remise -10 % (29 déc.)

- MURELLE10 actif dans Shopify (10 %, une fois par client, jusqu'au 31/03/2027, 0 utilisation). MURELLE5 est encore actif aussi : sans danger, plus affiché nulle part.
- Fenêtre publiée et vue en ligne, mais elle s'ouvre seule et cache le calculateur et les boutons d'achat. Proposition : bulle à toucher, `emails/klaviyo/PROMPT-claude-chrome-klaviyo-bulle-10-2026-12-29.md`, accord de l'utilisateur donné le 29 déc. sur le parcours complet (`maquettes/remise-10-parcours-2026-12-29.png`).
- Remise automatique en ligne (thème 212779860308) : après l'inscription, MURELLE10 est appliqué au panier. Reste à faire dans Klaviyo par Claude Chrome : bulle et textes ; puis un vrai essai d'inscription par l'utilisateur.
- Bulle -10 % réglée dans Klaviyo (UYvbNb : délai désactivé, pages vues 999 pour empêcher l'ouverture automatique) et corrigée dans le thème 212780679508 (58 px, texte sur une ligne, à gauche sur ordinateur). Reste : vrai essai d'inscription par l'utilisateur.
