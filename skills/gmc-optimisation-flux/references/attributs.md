# Attributs, titres, labels, diagnostics

Confiance : élevée sur le principe de chaque attribut ; moyenne sur les noms d'unités et identifiants exacts — vérifier dans la spécification officielle des données produit Google avant envoi.

## Formule de titre (papier peint)

`[Type] [Nom du motif] – [style ou sujet] [couleurs dominantes] – [finition] – sur mesure`

Exemples :
- « Papier peint panoramique Ondes Terracotta – motif ondulé terracotta et crème – mat – sur mesure »
- « Papier peint panoramique Jungle Nocturne – feuillage tropical vert sur fond noir – adhésif – sur mesure »

Pourquoi : les recherches réelles commencent par le type (« papier peint panoramique », « papier peint jungle »), puis le sujet et la couleur. Le nom du motif seul n'est recherché par personne tant que la marque est inconnue ; il va après le type. Marque en tête seulement quand elle est recherchée.
Longueur : ≤ 150 caractères ; les ~70 premiers sont les plus visibles.
Variantes (Signature / Adhésive) : la finition dans le titre de chaque variante.

## Table d'attributs

| Attribut | Valeur pour Murelle | Pourquoi |
| --- | --- | --- |
| `brand` | MURELLE | Obligatoire ; marque de la boutique pour un produit propre |
| `identifier_exists` | no | Sur-mesure sans GTIN |
| `mpn` | SKU de la variante (ex. MUR-ONDTER-SIG) | Identifiant stable, utile au suivi |
| `google_product_category` | Maison et jardin > Décoration > Papier peint (prendre l'ID dans la taxonomie Google officielle) | Classe le produit pour l'appariement |
| `product_type` | Papier peint > Panoramique > [Univers : Forêt / Tropical / Design / Gravure] | Arborescence propre, sert aussi à découper les campagnes |
| `material` | Papier intissé mat / Vinyle adhésif (selon la vraie fiche fournisseur) | Filtre et appariement |
| `color` | Couleurs dominantes, 1 à 3, séparées par « / » | Appariement des recherches par couleur |
| `pattern` | Sujet du motif (feuillage, ondulations, paysage gravé) | Appariement |
| `unit_pricing_measure` | 1 sqm | Affiche le prix au m² |
| `unit_pricing_base_measure` | 1 sqm | Base de comparaison |
| `price` | Prix de la configuration affichée par défaut sur la page | Cohérence page/flux |
| `shipping` / délai | Délai de traitement réel + acheminement | Cohérence et badge livraison |
| `image_link` / `additional_image_link` | Mise en situation en image principale, détail du motif en secondaire | Le papier peint se vend par l'ambiance |
| `lifestyle_image_link` | Photo pièce meublée | Surfaces visuelles (PMax, Discover) |

## Custom labels (5 disponibles : 0 à 4)

| Label | Contenu | Usage |
| --- | --- | --- |
| `custom_label_0` | Gamme : Signature / Adhésive | Enchérir selon la marge de chaque gamme |
| `custom_label_1` | Tranche de marge : haute / moyenne / basse | Séparer les ROAS cibles |
| `custom_label_2` | Univers : forêt / tropical / design / gravure | Lire quelle thématique vend |
| `custom_label_3` | Statut : test / gagnant / perdant (mis à jour à la main) | Couper les perdants, pousser les gagnants |
| `custom_label_4` | Libre (saison, nouveauté) | — |

Structure de départ conseillée avec petit budget : une seule campagne (Shopping standard ou PMax flux seul), groupes par `custom_label_0` ; ne découper davantage qu'avec assez de conversions pour piloter (repère : ~30 conversions / 30 jours par segment — confiance moyenne).

## Flux supplémentaire (Google Sheet)

Colonne A `id` = identifiant exact du produit dans Merchant Center, puis une colonne par attribut modifié (`title`, `product_type`, `custom_label_0`…). Ne jamais y mettre `price` ou `availability` : laisser Shopify les synchroniser, sinon risque d'écart prix page/flux.

## Diagnostics à suivre

| Quand | Où | Seuil d'action |
| --- | --- | --- |
| 72 h après envoi | Merchant Center > Produits > Besoin d'attention | Tout produit refusé ou « limité » : corriger avant de lancer la pub |
| J+7 | Google Ads > Produits : impressions par produit | 0 impression sur un produit éligible : revoir titre et catégorie |
| J+30 | Ads : clics, CTR, conversions, ROAS par custom_label | ROAS < seuil de rentabilité sur 30 j avec assez de clics : baisser l'enchère ou exclure ; CTR très bas : changer image principale |
| En continu | Merchant Center > Performances, onglet concurrence/prix si disponible | Prix nettement au-dessus du marché : le signaler, ne pas baisser sans calcul de marge |
