# Prompt Claude Chrome : authentifier murelle.fr pour l'envoi d'e-mails (Shopify, Klaviyo, OVH)

Zone DNS lue le 29 déc. : MX OVH, SPF `v=spf1 include:mx.ovh.com -all`, une vérification Google, aucun DMARC, aucun enregistrement Shopify ou Klaviyo.

```
Mission : authentifier le domaine murelle.fr pour l'envoi d'e-mails. Tu lis les enregistrements demandés par Shopify et Klaviyo, puis tu les AJOUTES dans la zone DNS chez OVH.

RÈGLES
- Dans OVH, tu ne fais qu'AJOUTER des enregistrements. Ne modifie, ne remplace et ne supprime aucun enregistrement existant : A, AAAA, MX, SPF, google-site-verification, www. Ne clique jamais sur « Réinitialiser ma zone DNS ».
- Si un enregistrement à ajouter porte le même nom qu'un enregistrement existant, si une page demande d'en modifier un ou de changer les serveurs DNS, arrête-toi et dis-le.
- Copie les valeurs exactement depuis l'écran. N'en invente aucune.
- Aucun paiement, aucun changement d'offre. Si une page demande un mot de passe, un code ou un captcha, arrête-toi et dis-le.
- Ne touche à rien d'autre dans Shopify, Klaviyo ou OVH.

ÉTAPE 1 – Shopify (lecture)
Admin cdskau-zu > Paramètres > Notifications > adresse e-mail de l'expéditeur > « Authentification du domaine de l'e-mail » et « Configuration de l'enregistrement DMARC » > « Afficher les étapes ». Relève chaque enregistrement : type, nom, valeur.

ÉTAPE 2 – Klaviyo (préparation)
Paramètres > Domaines (Domains) : ajoute un domaine d'envoi dédié pour murelle.fr, avec le sous-domaine « send ». Relève chaque enregistrement demandé : type, nom, valeur. Si Klaviyo propose de se connecter automatiquement à OVH, refuse et choisis la méthode manuelle. Si cette option est payante, passe cette étape et note-le.

ÉTAPE 3 – OVH
Espace client > Web Cloud > murelle.fr > Zone DNS. Recopie d'abord la liste complète des enregistrements actuels. Puis ajoute, un par un, ceux des étapes 1 et 2.
- Dans le champ sous-domaine, n'écris pas « .murelle.fr », OVH l'ajoute tout seul.
- Pour une valeur CNAME, termine par un point.
- DMARC : un seul enregistrement TXT, sous-domaine _dmarc, valeur : v=DMARC1; p=none;
  Si Shopify et Klaviyo en demandent un chacun, un seul suffit.

ÉTAPE 4 – Vérification
Attends 15 minutes, puis lance la vérification dans Shopify et dans Klaviyo. Si Klaviyo affiche le domaine comme vérifié, active-le (Apply domain). Si la vérification échoue, ne change rien : la propagation peut prendre 24 à 48 h.

COMPTE RENDU, en français, en bloc de code
1) Zone DNS avant : liste des enregistrements
2) Enregistrements ajoutés : type | nom | valeur | pour Shopify ou Klaviyo
3) Statut dans Shopify et dans Klaviyo, mot pour mot
4) Anciens enregistrements toujours présents : oui ou non
5) Autres modifications : aucune
```
