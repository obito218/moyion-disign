# Grille « Liste noire GMC »

Source : fiche « 🚫 LISTE NOIRE GMC » de la formation Ecom Boss (module 3, chapitre Stratégie d'incubation), complétée des contrôles concrets et du droit français. Règle d'or de la fiche : boutique neutre, élégante, 100 % transparente, sans marketing agressif.

## 1. Urgence et rareté artificielles
| Point | Où chercher | Infraction | Correction |
| --- | --- | --- | --- |
| Compte à rebours | Code du thème (`countdown`, `timer`, « expire dans »), extensions d'app actives, capture | Minuteur sur une offre qui n'expire pas vraiment, ou qui se relance | Supprimer le bloc ou désactiver l'extension |
| Faux stock limité | Thème (« plus que », « stock limité », « derniers articles »), capture | Quantité affichée inventée (le sur-mesure / dropshipping n'a pas de stock réel) | Supprimer le texte |
| Pop-up de ventes récentes | Apps installées + extensions actives (`.current.blocks`), capture | « X de Paris vient d'acheter » inventé | Désactiver l'extension, puis désinstaller l'app si inutile |

## 2. Promotions et prix
| Point | Où chercher | Infraction | Correction |
| --- | --- | --- | --- |
| Réductions massives | `compareAtPrice` des variantes, badges « -X % » dans le thème | Prix barré sans prix de référence réel (plus bas des 30 derniers jours), réductions de lancement permanentes | Vider `compareAtPrice`, pas de promo au lancement |
| Incohérence de prix | Prix variante ↔ prix affiché sur la fiche ↔ panier ↔ caisse ; frais de livraison affichés vs réglages | Prix différent à une étape, frais découverts au paiement | Aligner ; afficher les frais avant le panier. Le passage en caisse se vérifie par une commande test (❓ sinon) |

## 3. Promesses et allégations
| Point | Où chercher | Infraction | Correction |
| --- | --- | --- | --- |
| Allégations de santé | Descriptions, titres, pages | « soigne », « guérit », « traite » | « aide à », « favorise le confort », ou supprimer |
| Superlatifs absolus | Descriptions, bandeaux, accueil | « le meilleur », « miracle », « garanti à vie » sans page qui l'explique | Supprimer ou adosser à une vraie garantie écrite |
| Greenwashing | Textes, logos, images | « 100 % écologique », « bio », labels sans certification | Supprimer tant qu'il n'y a pas de certificat |
| Origine invérifiable (ajout) | Textes, « Notre histoire », collections | « fabriqué en France », « notre atelier » si faux | Remplacer par ce qui est vrai |

## 4. Éléments visuels
| Point | Où chercher | Infraction | Correction |
| --- | --- | --- | --- |
| Faux badges de confiance | Capture sous le bouton d'achat, images du thème | Images « 100 % Secure Checkout », « Satisfait ou remboursé » non fondées | Garder seulement les logos de paiement du thème et des textes vrais |
| Faux avis importés | Apps d'avis installées, métachamps d'avis, capture | Avis AliExpress importés, avis inventés | Partir à 0 avis ; plus tard, avis vérifiés de vrais clients |
| Image principale avec texte | Premier média de chaque produit (alt + capture) | Logo, filigrane, macaron « livraison gratuite », texte promo | Image neutre en première position |

## 5. Contenu inachevé
| Point | Où chercher | Infraction | Correction |
| --- | --- | --- | --- |
| Texte de remplissage | `grep -ri "lorem ipsum"` dans le thème, descriptions, pages | Lorem ipsum, « texte ici », « votre titre » | Remplacer |
| Collections ou pages vides | Collections du menu (produits ACTIVE), pages liées au menu, sections vides sur capture | Collection sans produit actif, page vide, section sans contenu | Remplir ou retirer du menu |
| Liens sociaux morts | Réglages du thème (clés `social`), pied de page | Icône vers shopify.com ou un compte inexistant | Mettre le vrai lien ou retirer l'icône |

## Après validation (fiche « NOUVELLE REGLE GOOGLE »)
La formation conseille d'attendre au moins 2 semaines après l'envoi à Merchant Center avant tout « branding ». Ensuite, seulement :
- de vraies promotions (prix de référence = plus bas des 30 jours précédents) ;
- des avis authentiques de clients réels.
Ces conditions sont aussi celles de la loi française : elles ne deviennent pas facultatives une fois le compte validé.
