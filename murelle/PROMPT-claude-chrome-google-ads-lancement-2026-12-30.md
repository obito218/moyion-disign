# Prompt Claude Chrome : passage en CPC manuel, 30 €/jour, groupes A/B/C

À lancer le jour du lancement seulement, une fois les points bloquants de `A-FAIRE-AVANT-LANCEMENT-30-DEC.md` levés. Source des ID : `CONTROLE-GOOGLE-ADS-2026-12-24.md`.

```
Tu es dans Google Ads, compte 643-614-7684 (Murelle), campagne « Shopping 1 ». Tu vas faire trois modifications, dans cet ordre, et rien d'autre : groupes de produits, stratégie d'enchères, budget. Ne touche ni aux conversions, ni aux mots clés à exclure, ni aux zones, ni aux réseaux. N'accepte aucune recommandation. Si une page demande une connexion, un captcha ou un paiement, ou si ce que tu vois ne correspond pas à ce prompt, arrête-toi et dis-le avant de modifier quoi que ce soit.

ÉTAPE 0 – État de départ (lecture)
Relève : statut de la campagne, stratégie d'enchères, budget, arborescence des groupes de produits. Attendu : Éligible, Maximiser les clics (CPC max 0,50 €), 5,00 €/jour, un seul groupe « Tous les produits ». Si c'est différent, arrête-toi et dis-le.

ÉTAPE 1 – Stratégie d'enchères
Paramètres de la campagne > Enchères : choisis « CPC manuel ». Si une case « Optimiseur de CPC » ou « Augmenter les conversions » est proposée, laisse-la décochée. Enregistre.

ÉTAPE 2 – Groupes de produits
Groupe d'annonces 1 > Groupes de produits. Subdivise « Tous les produits » par « ID d'article ». Ajoute ces 13 ID (ils commencent tous par shopify_zz_) avec leur CPC max :

CPC max 0,50 €
shopify_zz_16030392451412_58648422318420
shopify_zz_16030392451412_58648422351188
shopify_zz_16027301609812_58637593608532
shopify_zz_16027301609812_58637593641300
shopify_zz_16033135493460_58656914932052

CPC max 0,35 €
shopify_zz_16033118585172_58656860176724
shopify_zz_16026595000660_58631898562900
shopify_zz_16030338482516_58648299602260
shopify_zz_16030813421908_58650100007252

CPC max 0,20 €
shopify_zz_16033118585172_58656860209492
shopify_zz_16026595000660_58631898595668
shopify_zz_16031291998548_58652325445972
shopify_zz_16032632406356_58656113230164

Pour la ligne « Tout le reste dans Tous les produits » : choisis « Exclu ».
Si un ID est introuvable dans la liste proposée, ne l'invente pas : note-le et continue.
Enregistre.

ÉTAPE 3 – Budget
Passe le budget quotidien de 5,00 € à 30,00 €. Enregistre.

ÉTAPE 4 – Vérification (lecture)
Relis : stratégie d'enchères, budget, arborescence complète avec le CPC max de chaque ligne et le statut de « Tout le reste », statut de la campagne et du groupe d'annonces. Recopie tout message d'avertissement affiché.

COMPTE RENDU, en français, court
1) État de départ
2) Stratégie d'enchères : avant, après
3) Groupes de produits : tableau ID | CPC max | statut ; ID introuvables
4) Budget : avant, après
5) Statut de la campagne et avertissements
6) Autres modifications : aucune
```
