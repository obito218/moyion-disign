# Prompts Muse (vidéo) : 3 clips de salon pour la publicité MURELLE

Principe : Muse anime une **vraie photo de salon** (motif réel déjà sur le mur). Il ne dessine pas le papier peint. Une génération par clip, avec la photo indiquée en image de départ. Photos : `ads-video/images-depart/`.

Les prompts sont en français, à la demande. Si Muse suit mal une consigne (mur qui bouge, oiseau animé), la version anglaise est dans l'historique du dépôt (commit e7ed8a1).

## Clip 1 — photo `clip-1-lecho-des-forets.jpg`

```
Image vers vidéo. Utilise la photo jointe comme première image exacte. Durée 6 secondes, même format que la photo, rendu photoréaliste, 24 images par seconde, un seul plan continu, sans coupe.

Caméra : avancée très lente et régulière vers le canapé, environ 5 % plus près à la fin. Stable comme sur un trépied. Aucun tremblement, aucune rotation, aucune inclinaison.

Mouvement dans la scène : seulement la lumière et l'air. Les taches de soleil sur le tapis et le canapé se déplacent légèrement. Le voilage à gauche ondule doucement. Les feuilles derrière la fenêtre bougent un peu.

Règle absolue : la forêt sur le mur du fond est un papier peint imprimé, une image fixe et plate collée au mur. Elle reste strictement identique à la photo sur toutes les images : mêmes arbres, mêmes couleurs, même position, même netteté. Rien ne bouge, ne pousse, ne s'efface ni ne se transforme sur le mur. N'ajoute et ne retire aucun arbre, aucune branche, aucun oiseau, aucun objet. Les meubles, le lampadaire et le vase restent exactement à leur place.

Aucune personne, aucun animal, aucun texte, aucun logo, aucun sous-titre, aucun filigrane.

Son : ambiance calme d'une pièce et léger chant d'oiseaux venant de l'extérieur. Pas de musique, pas de voix.
```

## Clip 2 — photo `clip-2-jardin-des-brumes.jpg`

```
Image vers vidéo. Utilise la photo jointe comme première image exacte. Durée 6 secondes, même format que la photo, rendu photoréaliste, 24 images par seconde, un seul plan continu, sans coupe.

Caméra : glissement très lent et régulier vers la droite, environ 20 centimètres au total, en restant parallèle au mur du fond. Stable comme sur un trépied. Aucun tremblement, aucune rotation, aucun zoom.

Mouvement dans la scène : seulement la lumière et l'air. La lumière du soleil sur le canapé et le tapis se déplace légèrement. Le voilage à gauche ondule doucement. Les petites branches dans le vase en verre frémissent à peine.

Règle absolue : le jardin tropical sur le mur du fond est un papier peint imprimé, une image fixe et plate collée au mur. Il reste strictement identique à la photo sur toutes les images : mêmes palmiers, mêmes fleurs, mêmes couleurs, même position. Les deux oiseaux font partie de l'impression : ils sont peints, ils ne bougent jamais, ne volent jamais, ne clignent jamais des yeux. Rien ne bouge, ne pousse, ne s'efface ni ne se transforme sur le mur. N'ajoute et ne retire aucune plante, aucun oiseau, aucun objet. Le canapé, la table et la bibliothèque restent exactement à leur place.

Aucune personne, aucun animal, aucun texte, aucun logo, aucun sous-titre, aucun filigrane.

Son : ambiance calme d'une pièce et léger chant d'oiseaux venant de l'extérieur. Pas de musique, pas de voix.
```

## Clip 3 — photo `clip-3-jungle-nocturne.jpg`

```
Image vers vidéo. Utilise la photo jointe comme première image exacte. Durée 6 secondes, même format que la photo, rendu photoréaliste, 24 images par seconde, un seul plan continu, sans coupe.

Caméra : recul très lent et régulier, environ 5 % plus large à la fin, pour dévoiler un peu plus la pièce. Stable comme sur un trépied. Aucun tremblement, aucune rotation, aucune inclinaison.

Mouvement dans la scène : seulement la lumière et l'air. Les feuilles floues de la plante au premier plan à gauche se balancent légèrement. La lueur chaude du lampadaire reste constante. La lumière du soleil sur le tapis se déplace légèrement.

Règle absolue : la jungle vert sombre sur le mur du fond est un papier peint imprimé, une image fixe et plate collée au mur. Elle reste strictement identique à la photo sur toutes les images : mêmes feuilles, mêmes fleurs, mêmes couleurs, même position. Rien ne bouge, ne pousse, ne s'efface ni ne se transforme sur le mur. N'ajoute et ne retire aucune feuille, aucune fleur, aucun insecte, aucun objet. Le canapé, le fauteuil et la table restent exactement à leur place.

Aucune personne, aucun animal, aucun texte, aucun logo, aucun sous-titre, aucun filigrane.

Son : ambiance calme d'une pièce, très légère atmosphère de fin de journée. Pas de musique, pas de voix.
```

## Contrôle de chaque clip avant de le garder

1. Mettre la vidéo en pause sur la dernière image et la comparer à la photo de départ.
2. Le mur doit être identique : mêmes arbres, mêmes oiseaux, mêmes couleurs. Un oiseau qui bouge, une feuille en plus ou un mur qui « respire » : clip à refaire ou à jeter.
3. Aucun texte ni logo inventé dans l'image.

Un clip où le motif a changé montrerait un produit que le client ne recevra pas.

## Montage (fait ensuite, sans IA)

Structure et textes : voir `ANALYSE-VIDEOS-CONCURRENTS-2026-12-23.md`. L'ouverture (motif plein cadre), les textes, le logo et les formats 9:16 et 4:5 sont ajoutés au montage à partir des fichiers réels.

À la publication : cocher la mention « contenu créé par IA » proposée par la plateforme.
