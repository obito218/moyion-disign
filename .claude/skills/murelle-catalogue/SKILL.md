---
name: murelle-catalogue
description: Ajouter ou mettre à jour un motif (produit) dans la boutique Shopify MURELLE selon les règles du projet — création par duplication du produit modèle, import et ordre des images, textes alternatifs, collection (= catégorie du sélecteur de motifs), miniature, vérifications. À utiliser dès qu'il faut créer un produit, remplacer ou ajouter des images, ou associer des motifs dans « Choisissez votre motif ».
---

# Catalogue MURELLE

Outils : connecteur Shopify (`graphql_query`, `graphql_mutation`, `theme_screenshot`). Charger la skill Shopify `admin-graphql` avant la première requête. Images : contrôler d'abord avec la skill `murelle-visuels`.

## Règles
- Ne jamais inventer de nom, de référence fournisseur, de prix ou de lien. Le nom du produit fixe son adresse (`/products/<handle>`) : la faire valider par l'utilisateur, ne plus la changer une fois des annonces lancées.
- Ne créer aucun doublon : vérifier l'existence par l'adresse avant de créer.
- Ne modifier ni les autres produits, ni les collections existantes (hors ajout du produit traité), ni le thème.
- Ne jamais générer, redessiner ou retoucher une image.
- Ne rien supprimer : une image retirée d'une fiche reste dans Contenu → Fichiers.
- Toujours demander : nom, collection, ordre des images, si ce n'est pas précisé.

## Références (au 25/11/2026 — revérifier par requête avant usage)
- Produit modèle (brouillon) : `gid://shopify/Product/15992522768724` ; option « Gamme » : Signature / Adhésive (prix au m² : 45 / 53 € TTC à ce jour). Essentielle (37 €) a été supprimée de tous les produits le 29/11/2026 : ne jamais la recréer.
- Collections : `design-et-inspiration` 737673871700 · `foret-et-sous-bois` 737673773396 · `tropical-et-jungle` 737673806164 · `nos-motifs-du-moment` 737709064532 · `frontpage` (Page d'accueil) 696826429780 — la duplication y ajoute le produit : l'en retirer. (`chambre-enfant-et-bebe` supprimée le 27/11/2026.)
- Sélecteur « Choisissez votre motif » (bloc `murelle-motifs`) : automatique par catégorie. Une catégorie = une collection dont le métachamp `murelle.categorie_motifs` (booléen) est vrai : `foret-et-sous-bois`, `tropical-et-jungle`, `design-et-inspiration`. Tous les motifs de la collection y figurent, dans l'ordre de la collection. Un motif ne doit être que dans **une** catégorie (sinon la première est prise ; avertissement dans l'éditeur). L'ancien métaobjet `famille_motifs` n'est plus lu (données gardées).
- Miniature du sélecteur : métachamp produit `murelle.miniature_motif` (file_reference, image) = le motif à plat (le fichier peut rester hors galerie). Sans miniature : carré pris en haut au centre de la photo principale.
- Thème en ligne (publié le 27/11/2026) : « MURELLE – 27 nov » `gid://shopify/OnlineStoreTheme/210120212820` (l'ancien « Horizon – Gammes » 209539301716 est dépublié).

## Procédure : nouveau motif
1. **Existe-t-il ?** `productByIdentifier(identifier: {handle: "<handle>"}) { id }` → si oui, passer en mise à jour.
2. **Images** : copier les fichiers reçus, sans modification, dans `murelle/visuels/<handle>/` ; commit + push sur la branche de travail. Le conteneur ne joint pas `cdn.shopify.com`, mais `raw.githubusercontent.com` oui (dépôt public) : l'URL brute sert de source d'import.
3. **Créer** :
   ```graphql
   mutation { productDuplicate(productId: "gid://shopify/Product/15992522768724", newTitle: "<Nom>", newStatus: ACTIVE, includeImages: false, synchronous: true) { newProduct { id handle } userErrors { field message } } }
   ```
4. **Collection et étiquettes** :
   ```graphql
   mutation($p: ProductUpdateInput!) { productUpdate(product: $p) { product { handle tags collections(first: 5) { nodes { handle } } } userErrors { field message } } }
   ```
   avec `{"id": "...", "tags": ["design", "ref:<référence fournisseur si fournie>"], "collectionsToJoin": ["gid://shopify/Collection/<id>"], "collectionsToLeave": ["gid://shopify/Collection/696826429780"]}`.
5. **Importer les images** : `fileCreate(files: [{originalSource: "<URL brute GitHub>", contentType: IMAGE, filename: "MURELLE_..", alt: ".."}])`, puis interroger `node(id:) { ... on MediaImage { fileStatus image { width height url } } }` jusqu'à `READY`. Shopify ajoute un suffixe au nom si le fichier existe déjà : ce n'est pas un doublon de produit.
6. **Attacher sans copier** : `fileUpdate(files: [{id: "<MediaImage>", referencesToAdd: ["<Product>"]}])`.
7. **Ordonner** : `productReorderMedia(id: "<Product>", moves: [{id: "<MediaImage>", newPosition: "0"}, ...])` (tâche asynchrone : relire ensuite l'ordre).
8. **Image principale = motif à plat** (règle catalogue, pour la fiche, les collections, l'image de partage, les données structurées et le futur flux Google & YouTube, qui prend la 1re image comme `image_link`) :
   - `metafieldsSet` sur `murelle.miniature_motif` (type `file_reference`) avec l'image du motif à plat (fichier fournisseur, sans meuble ni décor, sans texte, jamais retouché) ;
   - cette même image doit être **dans la galerie, en position 0** (`fileUpdate referencesToAdd` si besoin, puis `productReorderMedia` avec `newPosition: "0"`), les ambiances ensuite ;
   - ne jamais attribuer d'image propre aux variantes (gammes) : Google utiliserait l'image de variante.
   - Contrôle de tout le catalogue : `products(query: "status:active") { title featuredMedia { id } metafield(namespace: "murelle", key: "miniature_motif") { value } }` → `featuredMedia.id` doit égaler la miniature ; lister les produits sans miniature (motif à plat à demander à l'utilisateur).
9. **Sélecteur** : rien à coder ni à déclarer ; l'ajout à la collection-catégorie (étape 4) suffit.
10. **SEO (obligatoire : le modèle n'a ni titre SEO ni texte propre)** : `productUpdate` avec
    - `seo.title` : « Papier Peint Panoramique <thème éventuel> <Nom> | MURELLE » (≤ 70 caractères) ;
    - `seo.description` : 145–160 caractères, ce qu'on voit + « Imprimé à vos dimensions, dès 45 €/m². » (prix revérifié sur les variantes) ;
    - `descriptionHtml` unique, **structure éditoriale `.m-desc` (depuis le 01/12/2026)** : ajouter une entrée au tableau `MOTIFS` de `murelle/descriptions/generer.py`, lancer `python3 -I generer.py` puis `python3 -I verifier.py` (structure, mots bannis, phrases répétées, liens vers des pages en ligne), et envoyer le fichier `murelle/descriptions/2026-12-01/<handle>.html` tel quel. Plan : « L'inspiration » + `<h2>` de recherche + 2 paragraphes (« papier peint panoramique » en `<strong>` dans le 1er) → « Les détails du motif » : 3 éléments propres au motif (titre `<h4>` + phrase) → « L'art de vivre MURELLE » + `<h2>` « Où poser… / Quelle pièce… » + 1 paragraphe d'associations → « Idéal pour » : uniquement les pièces justifiées → « Sur mesure » (texte commun : prix au m², finitions Signature et Adhésive, « ni repris ni échangé, sauf défaut ») → liens vers 1–2 motifs **actifs** proches et la collection → signature d'une phrase, différente de toutes les autres. Le style est dans `assets/murelle.css` (bloc « description éditoriale (.m-desc) »). Rien d'inventé (matière, délai, certification) ; décrire uniquement ce que montrent les images. Ne pas modifier une description dans l'éditeur visuel de Shopify : passer par le mode HTML pour garder les classes `m-desc`.
    - Demander si le motif va aussi dans « Nos motifs du moment » (`nos-motifs-du-moment` 737709064532, mise en avant de l'accueil).

## Procédure : remplacer une image
Importer la nouvelle (étapes 5–6), la placer à la position de l'ancienne (étape 7), puis `fileUpdate(files: [{id: "<ancienne>", referencesToRemove: ["<Product>"]}])`. Ne pas utiliser `originalSource` sur l'ancien fichier si l'extension change (Shopify exige la même extension).

## Vérifications (obligatoires avant de dire « fait »)
1. Requête : `product { status seo { title description } collections { handle } featuredMedia { id } media(first: 20) { nodes { id alt ... on MediaImage { image { url width height } } } } }` → ordre, image principale, collection, titre et description SEO remplis.
2. Captures `theme_screenshot` (thème 210120212820) : la collection et la fiche, `viewport: both`.
3. Configurateur : ouvrir `/products/<handle>?variant=<id Signature>&largeur=400&hauteur=270` → Signature cochée, mur 10,8 m², facturé 11 m² (surface du mur arrondie au m² supérieur), total 495 € à 45 €/m².
4. Images : repérer les bandes parasites (restes de montage, liseré blanc) en haut et en bas de chaque image ; si présentes, retirer uniquement ces lignes, sans redimensionner, en WebP sans perte, et garder l'original dans `originaux/`.
5. Sélecteur : la fiche montre tous les motifs de sa catégorie (et aucun autre), le motif courant encadré, nom et prix au m² de la gamme ; le nouveau motif apparaît aussi sur les fiches des autres motifs de la catégorie.
6. Ajouter une ligne à `murelle/COMPTE-RENDU.md` (quoi, où, limites : résolution, référence manquante), commit + push.

## Pièges déjà rencontrés (API 2026-10 et outils)
- `collectionUpdate(collection:)` (plus `input:`) ; ajout aux collections via `productUpdate.collectionsToJoin` ; `Publication.name` → `catalog.title` ; `Shop.billingAddress` → `shopAddress`.
- `theme_bash` : pas de `;` ni `||` entre commandes, limite d'environ 1 appel par minute ; `theme_screenshot` aussi limité : regrouper les vérifications.
- Les commits sur le thème en ligne restent « en attente de publication » (publication refusée à l'outil) : modifier une copie non publiée, puis la faire publier par l'utilisateur. Images et textes produit sont visibles partout dès l'import.
