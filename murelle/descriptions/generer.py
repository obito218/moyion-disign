# Descriptions éditoriales MURELLE (structure « m-desc », 1er décembre 2026).
# Une entrée par motif ; tout le contenu vient de la description précédente du motif
# (sauvegarde-2026-12-01/), réorganisé. Rien d'inventé : ni matière, ni délai, ni certification.
# Usage : python3 generer.py  → écrit 2026-12-01/<handle>.html
import os
from html import escape

ICI = os.path.dirname(os.path.abspath(__file__))

MOTIFS = [
    dict(
        handle="elegance-botanique", nom="Élégance Botanique",
        titre="Un papier peint panoramique arboré, gravé en sépia",
        intro=[
            "De grands arbres au feuillage dense se découpent au premier plan, devant des collines, des montagnes et une ville au bord de l'eau. Ce <strong>papier peint panoramique</strong> Élégance Botanique reprend le style d'une gravure, en tons sépia et gris.",
            "En haut du mur, un ciel nuageux laisse respirer le dessin.",
        ],
        details=[
            ("Des plans superposés", "Troncs et branches très détaillés à gauche, arbres plus légers à droite : le paysage se construit par couches."),
            ("Une vallée en perspective", "Au centre, la vallée s'éloigne vers les montagnes et donne l'impression d'une fenêtre ouverte."),
            ("Le sépia et le gris", "Une gravure sans couleur vive, qui apporte du caractère sans dominer la pièce."),
        ],
        titre_vie="Quelle pièce pour un paysage en sépia ?",
        vie="Le dessin se lit bien derrière un canapé ou un lit, sur toute la largeur du mur, où il installe une atmosphère posée. Le beige, le blanc cassé, le bois clair, les tissus écrus et le vert sauge l'accompagnent sans le concurrencer.",
        pieces=["Salon", "Chambre", "Bureau", "Bibliothèque"],
        liens='Pour une autre gravure ancienne, découvrez <a href="/products/brume-dautrefois">Brume d\'autrefois</a>, ou parcourez nos <a href="/collections/foret-et-sous-bois">papiers peints panoramiques forêt et sous-bois</a>.',
        signature="Quelques arbres gravés, et la pièce gagne un horizon.",
    ),
    dict(
        handle="ondes-noires", nom="Ondes Noires",
        titre="Un papier peint ondulé noir et crème, tout en contraste",
        intro=[
            "Des bandes noires épaisses serpentent sur un fond crème et se resserrent par endroits jusqu'à former des tourbillons. Ce <strong>papier peint panoramique</strong> Ondes Noires repose sur un seul contraste : deux couleurs, aucun dégradé.",
            "Le noir est franc, le crème reste chaud : l'ensemble garde de la douceur malgré la force du dessin.",
        ],
        details=[
            ("Des lignes jamais identiques", "Les ondulations ne se répètent pas à l'identique d'un bord à l'autre du mur."),
            ("Un mouvement sans direction", "Tantôt horizontales, tantôt en boucles serrées, elles font circuler le regard sans point fixe."),
            ("Deux couleurs, aucun dégradé", "Un noir franc sur un crème chaud : le contraste suffit à faire le décor."),
        ],
        titre_vie="Où poser un panoramique noir et crème ?",
        vie="Derrière un canapé clair, un buffet en bois ou une console en pierre, le motif tient le rôle de pièce maîtresse et donne du relief à un intérieur sobre. Le bois, le laiton, le lin et la pierre adoucissent le noir ; un mobilier sombre ou métallique renforce l'effet graphique.",
        pieces=["Salon", "Entrée", "Couloir", "Chambre"],
        liens='Le même dessin existe en <a href="/products/ondes-terracotta">ondulations terracotta</a> et en <a href="/products/ondes-sauge">ondulations vert sauge</a>. Pour d\'autres murs graphiques, parcourez nos <a href="/collections/design-et-inspiration">papiers peints panoramiques design</a>.',
        signature="Deux couleurs suffisent quand la ligne a du souffle.",
    ),
    dict(
        handle="ondes-terracotta", nom="Ondes Terracotta",
        titre="Un papier peint ondulé terracotta, aux tons d'argile et de sable",
        intro=[
            "Des ondulations couleur terre cuite glissent sur un fond crème, s'élargissent puis se resserrent en volutes. Ce <strong>papier peint panoramique</strong> Ondes Terracotta joue sur deux teintes chaudes, proches de l'argile et du sable.",
            "Le mur gagne une présence franche, sans dureté.",
        ],
        details=[
            ("Des volutes libres", "Le dessin ne suit aucune grille : certaines bandes traversent tout le mur, d'autres se replient en boucles serrées."),
            ("Un mouvement continu", "D'un bord à l'autre, les courbes s'enchaînent sans rupture."),
            ("La terracotta en premier rôle", "La terre cuite domine, le crème laisse respirer l'ensemble."),
        ],
        titre_vie="Quelle pièce pour un papier peint terracotta ?",
        vie="Sur un mur entier, le motif réchauffe la pièce à lui seul. Il prend toute sa mesure face au bois clair, au rotin, au lin, à la bouclette et à la céramique ; le vert olive des plantes ou d'un velours fait ressortir sa chaleur.",
        pieces=["Salon", "Salle à manger", "Entrée", "Chambre"],
        liens='Le même tracé existe en <a href="/products/ondes-noires">noir sur fond crème</a> et en <a href="/products/ondes-sauge">vert sauge</a>. D\'autres motifs graphiques vous attendent dans la collection de <a href="/collections/design-et-inspiration">papiers peints panoramiques design</a>.',
        signature="La chaleur de l'argile, déroulée d'un bord à l'autre du mur.",
    ),
    dict(
        handle="ondes-sauge", nom="Ondes Sauge",
        titre="Un papier peint vert sauge à motif ondulé, en deux verts",
        intro=[
            "Des bandes vert olive ondulent sur un fond vert très pâle, presque blanc. Ce <strong>papier peint panoramique</strong> Ondes Sauge reprend le tracé des Ondes dans une version végétale, sans autre couleur que ses deux verts.",
            "Sur un mur entier, il apporte une impression de calme et de nature, même dans une pièce sans plantes.",
        ],
        details=[
            ("Des lignes d'eau", "Les courbes se croisent, s'élargissent et se referment en petites boucles, comme des lignes d'eau ou des veines de pierre."),
            ("Deux verts accordés", "Du vert olive au vert presque blanc, l'écart de teinte reste doux."),
            ("Une présence discrète", "Le motif se voit sans être bruyant et structure la pièce sans l'assombrir."),
        ],
        titre_vie="Où poser un papier peint vert olive ?",
        vie="Le vert sauge installe une ambiance reposante. Il se marie avec le chêne, le noyer clair, le laiton, le lin naturel et les touches dorées ; un canapé ou des coussins vert olive prolongent le motif dans la pièce.",
        pieces=["Chambre", "Salon", "Entrée", "Salle à manger"],
        liens='Le même dessin existe en <a href="/products/ondes-noires">noir et crème</a> et en <a href="/products/ondes-terracotta">terracotta</a>. Retrouvez tous nos murs graphiques dans la collection de <a href="/collections/design-et-inspiration">papiers peints panoramiques design</a>.',
        signature="Un vert qui apaise, même loin de tout jardin.",
    ),
    dict(
        handle="brume-dautrefois", nom="Brume d'autrefois",
        titre="Un papier peint panoramique d'après une gravure ancienne",
        intro=[
            "De grands arbres feuillus encadrent la scène et s'ouvrent, au centre, sur un village au clocher posé au bord de l'eau. Ce <strong>papier peint panoramique</strong> Brume d'autrefois reproduit une gravure ancienne, avec son lavis de gris-bleu et de sépia.",
            "Au-dessus, un ciel clair traversé d'oiseaux ; au loin, le paysage se perd dans la brume.",
        ],
        details=[
            ("Une scène de chasse", "Au premier plan, des cavaliers et des personnages traversent les herbes hautes."),
            ("Le village au clocher", "Au centre, plus clair, le village et l'eau ouvrent la perspective."),
            ("Des arbres en cadre", "Sur les côtés, troncs et feuillages très détaillés encadrent naturellement un meuble ou un lit."),
        ],
        titre_vie="Dans quelle pièce poser un paysage ancien ?",
        vie="Sur un mur entier, la composition donne à la pièce une profondeur de tableau : derrière un canapé, autour d'une table, ou face à la porte d'entrée, où elle crée une perspective dès l'arrivée. Le lin, le bois et la pierre prolongent ses tons.",
        pieces=["Salon", "Salle à manger", "Entrée", "Chambre"],
        liens='Si les paysages gravés vous attirent, découvrez aussi <a href="/products/elegance-botanique">Élégance Botanique</a> et l\'ensemble de nos <a href="/collections/foret-et-sous-bois">papiers peints panoramiques forêt et sous-bois</a>.',
        signature="Un village au loin, une chasse dans les herbes : le mur se met à raconter.",
    ),
    dict(
        handle="jardin-des-brumes", nom="Jardin des Brumes",
        titre="Un papier peint tropical aux tons doux, comme un jardin d'hiver",
        intro=[
            "Un grand palmier se dresse au centre, entouré de bananiers, de fougères et de larges feuilles qui se perdent dans la brume. Ce <strong>papier peint panoramique</strong> tropical Jardin des Brumes réunit un jardin luxuriant et une palette douce.",
            "L'ambiance est celle d'une serre ou d'un jardin d'hiver, sans couleurs criardes.",
        ],
        details=[
            ("Des verts sauge et des beiges", "Quelques touches rouille sur les feuilles et les fleurs réchauffent la palette."),
            ("Deux oiseaux, une fleur blanche", "Un oiseau traverse le ciel, un autre se tient perché à droite ; une fleur blanche éclaire le bas du dessin."),
            ("Une profondeur voilée", "Les plantes du premier plan sont détaillées, celles du fond s'effacent dans un voile clair."),
        ],
        titre_vie="Dans quelle pièce poser un papier peint jungle ?",
        vie="Sa palette douce lui permet d'occuper tout un mur sans dominer la pièce. Le bois clair, le rotin, la bouclette, les céramiques et les plantes vertes prolongent le jardin ; les tons beige et sable gardent l'ensemble lumineux.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/tropical-et-jungle">papiers peints panoramiques tropicaux</a>, ou, pour une autre scène de végétation dans la brume, <a href="/products/brume-dautrefois">Brume d\'autrefois</a>.',
        signature="Un jardin d'hiver, ouvert en toute saison.",
    ),
    dict(
        handle="jungle-nocturne", nom="Jungle Nocturne",
        titre="Un papier peint jungle aux verts profonds, sur fond de nuit",
        intro=[
            "Jungle Nocturne est un <strong>papier peint panoramique</strong> tropical qui fait surgir de grandes feuilles de bananier d'un fond presque noir.",
            "Posé sur tout un mur, ce décor végétal dense donne à la pièce l'ambiance d'une jungle à la tombée de la nuit, surtout sous une lumière chaude.",
        ],
        details=[
            ("Des feuilles nervure par nervure", "Du vert tendre au vert sauge, chaque feuille de bananier est dessinée avec précision."),
            ("Des palmes dans l'ombre", "À l'arrière-plan, des palmes plus sombres se fondent dans le fond et creusent la profondeur du mur."),
            ("Quelques fleurs", "Une grappe blanche au centre, une fleur orangée à droite, des orchidées rosées en bas et de petites touches jaunes."),
        ],
        titre_vie="Où poser un papier peint tropical sombre ?",
        vie="Son fond sombre s'accorde avec des murs clairs, le bois, le lin, le rotin et les velours verts. Devant lui, un canapé crème, une table en bois ou des meubles couleur sable ressortent nettement.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/tropical-et-jungle">papiers peints panoramiques tropicaux</a>, dont <a href="/products/jardin-des-brumes">Jardin des Brumes</a>, version claire et brumeuse du jardin tropical, ou nos paysages <a href="/collections/foret-et-sous-bois">forêt et sous-bois</a>.',
        signature="Quand la lumière baisse, la jungle s'avance.",
    ),
    dict(
        handle="lecho-des-forets", nom="L'Écho des Forêts",
        titre="Un papier peint forêt brumeuse, en gris, beige et kaki",
        intro=[
            "L'Écho des Forêts est un <strong>papier peint panoramique</strong> forestier qui montre une futaie dans la brume : de grands arbres aux troncs fins montent sur toute la hauteur du mur.",
            "Les tons restent doux, du gris au taupe, et installent une atmosphère calme, sans couleur vive.",
        ],
        details=[
            ("Des pins au premier plan", "À droite, des pins aux branches étagées ; devant eux, des feuillages et des buissons plus nets et plus sombres."),
            ("Un rendu de lavis", "Les contours estompés rappellent un lavis plutôt qu'un dessin précis."),
            ("La brume en profondeur", "Plus loin, les silhouettes des arbres s'effacent dans une brume claire."),
        ],
        titre_vie="Dans quelle pièce poser un papier peint forêt ?",
        vie="Ce paysage ouvre la pièce sur une forêt : derrière un canapé, autour d'une table, ou le long d'un mur d'entrée, au-dessus d'un meuble bas. Le bois, le lin, la bouclette, la pierre et les verts olive s'accordent avec ses tons ; un mobilier crème ou en bois clair prolonge sa douceur.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/foret-et-sous-bois">papiers peints panoramiques forêt et sous-bois</a>, dont <a href="/products/elegance-botanique">Élégance Botanique</a> et sa gravure de grands arbres, ou, pour un décor végétal plus exotique, <a href="/products/jardin-des-brumes">Jardin des Brumes</a>.',
        signature="Une futaie dans la brume, et le silence entre dans la pièce.",
    ),
    dict(
        handle="elegance-des-brumes", nom="Élégance des Brumes",
        titre="Un papier peint tropical gris, en camaïeu lumineux",
        intro=[
            "Élégance des Brumes est un <strong>papier peint panoramique</strong> tropical dessiné en gris : au centre, un grand arbre au tronc noueux déploie ses branches, entouré de palmiers, de fougères et de feuillages larges.",
            "Le fond, presque blanc, laisse passer quelques nuages au-dessus de la végétation.",
        ],
        details=[
            ("Un arbre au tronc noueux", "Au centre, il déploie ses branches au-dessus des palmiers et des fougères."),
            ("De l'anthracite au gris perle", "Les plantes du premier plan sont dessinées avec précision, avec quelques reflets bleutés."),
            ("Une brume claire", "Derrière, les silhouettes s'éclaircissent et donnent au paysage sa profondeur."),
        ],
        titre_vie="Dans quelle pièce poser un papier peint tropical gris ?",
        vie="Ce jardin tropical en camaïeu de gris garde une atmosphère calme et lumineuse. Ses gris s'accordent avec le blanc, le lin, le bois clair et les tissus écrus ; des touches de vert ou de noir le réchauffent sans le surcharger.",
        pieces=["Salon", "Chambre", "Salle à manger", "Entrée"],
        liens='Retrouvez nos <a href="/collections/tropical-et-jungle">papiers peints panoramiques tropicaux</a>, dont <a href="/products/jardin-des-brumes">Jardin des Brumes</a> et ses verts sauge, ou <a href="/products/jungle-nocturne">Jungle Nocturne</a> pour un décor plus sombre.',
        signature="Toute une jungle, dite en nuances de gris.",
    ),
    dict(
        handle="clairiere-dautomne", nom="Clairière d'Automne",
        titre="Un papier peint forêt façon gravure ancienne, ouvert sur la campagne",
        intro=[
            "Clairière d'Automne est un <strong>papier peint panoramique</strong> forêt dessiné à la manière d'une gravure ancienne, en gris et en beige : de grands arbres d'un côté, une prairie et un étang de l'autre.",
            "Le paysage ouvre la pièce comme une fenêtre sur la campagne, avec une atmosphère calme et sans couleur vive.",
        ],
        details=[
            ("Des arbres aux troncs noueux", "À droite, un feuillage dense ; à gauche, des arbres plus fins qui s'ouvrent sur la clairière."),
            ("L'étang et ses roseaux", "Au premier plan, feuillages et roseaux sont gravés trait par trait."),
            ("Un village à l'horizon", "Au-delà de l'eau, maisons aux toits de chaume, champs et bosquets s'éclaircissent sous un ciel traversé par un oiseau."),
        ],
        titre_vie="Dans quelle pièce poser un paysage champêtre ?",
        vie="Derrière un canapé, autour d'une table ou face à la porte d'entrée, le paysage accueille le regard. Ses gris et ses beiges s'accordent avec le travertin, la bouclette, le lin et le bois clair ; une lumière chaude fait ressortir le détail des feuillages.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/foret-et-sous-bois">papiers peints panoramiques forêt et sous-bois</a>, dont <a href="/products/brume-dautrefois">Brume d\'autrefois</a> et son village au clocher, ou <a href="/products/elegance-botanique">Élégance Botanique</a> pour une autre gravure de grands arbres.',
        signature="La campagne au bord de l'étang, à portée de regard.",
    ),
    dict(
        handle="lecho-des-bois", nom="L'Écho des Bois",
        titre="Un papier peint forêt en noir et gris, au trait de gravure",
        intro=[
            "L'Écho des Bois est un <strong>papier peint panoramique</strong> forêt dessiné à la manière d'une gravure : de grands arbres feuillus se serrent sur toute la largeur du mur, entre des troncs fins et élancés.",
            "Le noir et le gris, posés sur un fond clair, installent une atmosphère calme et graphique.",
        ],
        details=[
            ("Un feuillage gravé", "Chaque feuillage est tracé trait par trait, en noir et en gris."),
            ("Des trouées dans la brume", "Entre les cimes, des ouvertures laissent voir des collines et des nuages."),
            ("Le clair et le sombre", "Les feuillages alternent les tons clairs et plus sombres, ce qui donne du relief à la forêt."),
        ],
        titre_vie="Dans quelle pièce poser un papier peint forêt en noir et gris ?",
        vie="Derrière un canapé, autour d'une table ou derrière une tête de lit, ce sous-bois habille le mur sans couleur vive. Ses noirs et ses gris s'accordent avec le travertin, la bouclette, le lin et le bois clair ; une lumière chaude adoucit le contraste du dessin.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/foret-et-sous-bois">papiers peints panoramiques forêt et sous-bois</a>, dont <a href="/products/clairiere-dautomne">Clairière d\'Automne</a>, une autre gravure avec son étang et son village, ou <a href="/products/lecho-des-forets">L\'Écho des Forêts</a> pour une forêt dans la brume en gris, beige et kaki.',
        signature="Un sous-bois au trait, où chaque feuille compte.",
    ),
    dict(
        handle="eden", nom="Éden",
        titre="Un papier peint tropical au dessin léger, en gris clair",
        intro=[
            "Éden est un <strong>papier peint panoramique</strong> tropical dessiné à la manière d'une gravure : de grands palmiers et des arbres feuillus encadrent une rivière qui serpente vers des collines lointaines.",
            "Le dessin reste en gris clair sur un fond pâle et ouvre la pièce sur un ailleurs paisible.",
        ],
        details=[
            ("Un léopard au bord de l'eau", "À gauche, il avance le long de la rivière."),
            ("Un échassier en vol", "Au-dessus des cimes, un grand échassier traverse le ciel, ailes déployées."),
            ("Des feuilles au premier plan", "De larges feuilles tropicales ferment la scène au bas du mur."),
        ],
        titre_vie="Dans quelle pièce poser un papier peint tropical clair ?",
        vie="Derrière un canapé, autour d'une table ou derrière une tête de lit, Éden installe une jungle lumineuse. Ses gris clairs s'accordent avec le travertin, la bouclette, le lin, la corde tressée et le bois clair ; une lumière chaude réchauffe le dessin.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/tropical-et-jungle">papiers peints panoramiques tropicaux</a>, dont <a href="/products/elegance-des-brumes">Élégance des Brumes</a> et ses palmiers dans la brume grise, ou <a href="/products/jardin-des-brumes">Jardin des Brumes</a>, son grand palmier et ses fougères.',
        signature="Un léopard au bord de l'eau, un échassier dans le ciel : l'ailleurs commence au mur.",
    ),
    dict(
        handle="composition", nom="Composition",
        titre="Un papier peint géométrique aux tons doux, façon collage",
        intro=[
            "Composition est un <strong>papier peint panoramique</strong> géométrique : des cercles, des demi-cercles, des arches et des rectangles se superposent sur toute la largeur du mur, comme les pièces d'un collage.",
            "Les teintes restent douces : beige, crème, rose terracotta, taupe, gris et bleu pâle.",
        ],
        details=[
            ("Des formes qui se chevauchent", "Leurs superpositions créent des transparences et de nouvelles nuances."),
            ("De fines rayures", "Certaines formes sont pleines, d'autres traversées de fines rayures verticales."),
            ("Un grain de toile", "Le grain léger du fond rappelle une toile."),
        ],
        titre_vie="Dans quelle pièce poser un papier peint géométrique ?",
        vie="Ce motif apporte une présence graphique calme, dans l'esprit d'une maison d'architecte. Ses beiges et ses roses poudrés s'accordent avec le travertin, la bouclette, le lin et le bois clair ; une lumière chaude fait ressortir le jeu des transparences.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/design-et-inspiration">papiers peints panoramiques design</a>, dont <a href="/products/ondes-terracotta">Ondes Terracotta</a> et ses ondulations sur fond crème, ou <a href="/products/ondes-sauge">Ondes Sauge</a> et ses deux verts.',
        signature="Le calme d'un mur d'architecte, en quelques formes douces.",
    ),
    dict(
        handle="terre-graphique", nom="Terre Graphique",
        titre="Un papier peint géométrique aux couleurs de la terre",
        intro=[
            "Terre Graphique est un <strong>papier peint panoramique</strong> géométrique qui assemble des formes simples en une grande mosaïque : demi-cercles, ovales noirs, arches, triangles et formes en sablier, chacune posée dans son propre rectangle.",
            "Les couleurs restent celles de la terre : terracotta, ocre, brun, noir, gris, beige et crème.",
        ],
        details=[
            ("Des aplats emboîtés", "Les blocs s'assemblent sans ligne de séparation, comme une composition moderniste peinte en aplats."),
            ("Un point d'ancrage", "Au centre, un sablier terracotta et un ovale noir retiennent le regard."),
            ("Des courbes en écho", "Sur les côtés, des ovales ocre empilés et des arches reprennent les mêmes courbes à d'autres échelles."),
        ],
        titre_vie="Où poser un papier peint aux couleurs de la terre ?",
        vie="Posé sur tout un mur, le motif fait de la paroi une pièce graphique et chaleureuse. Ses tons s'accordent avec le bois, le lin, la pierre, la céramique et les fibres naturelles ; un mobilier clair et sobre laisse la composition occuper tout le mur.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/design-et-inspiration">papiers peints panoramiques design</a>, ou, dans les mêmes tons, <a href="/products/ondes-terracotta">Ondes Terracotta</a> et ses ondulations sur fond crème.',
        signature="Les couleurs de la terre, assemblées pièce par pièce.",
    ),
    dict(
        handle="toile-sauvage", nom="Toile Sauvage",
        titre="Un papier peint jungle façon gravure, peuplé d'animaux",
        intro=[
            "Toile Sauvage est un <strong>papier peint panoramique</strong> tropical dessiné à la manière d'une gravure ancienne : sous de grands arbres chargés de fruits, un lion se repose au bord d'une clairière.",
            "Le dessin reste en camaïeu de kaki, de sépia et de crème, et se lit comme un tableau.",
        ],
        details=[
            ("Des animaux cachés", "Un cerf dans les feuillages, deux perroquets sur une branche, des singes dans les arbres et un héron au milieu des roseaux."),
            ("Des oiseaux en vol", "Au loin, des oiseaux traversent le ciel au-dessus d'un bosquet au bord de l'eau."),
            ("Deux lectures", "De loin, une forêt dense ; de près, une scène pleine de détails, gravée trait par trait."),
        ],
        titre_vie="Dans quelle pièce poser un papier peint façon gravure ?",
        vie="Derrière un canapé, autour d'une table ou derrière une tête de lit, le paysage animé se découvre à chaque regard. Ses tons kaki et sépia s'accordent avec le bois, le lin, la bouclette, le travertin et les tons crème ; une lumière chaude fait ressortir les détails du dessin.",
        pieces=["Salon", "Salle à manger", "Chambre", "Entrée"],
        liens='Retrouvez nos <a href="/collections/tropical-et-jungle">papiers peints panoramiques tropicaux</a>, dont <a href="/products/jardin-des-brumes">Jardin des Brumes</a> et ses palmiers dans la brume, ou, pour d\'autres gravures, <a href="/products/brume-dautrefois">Brume d\'autrefois</a>.',
        signature="De loin une forêt, de près toute une ménagerie.",
    ),
]


def html(m):
    details = "\n".join(f"<li><h4>{escape(t, quote=False)}</h4><p>{escape(x, quote=False)}</p></li>" for t, x in m["details"])
    pieces = "".join(f"<li>{escape(p, quote=False)}</li>" for p in m["pieces"])
    intro = "\n".join(f"<p>{p}</p>" for p in m["intro"])
    return f"""<div class="m-desc">
<p class="m-desc__kicker">L'inspiration</p>
<h2 class="m-desc__title">{escape(m['titre'], quote=False)}</h2>
{intro}
<h3 class="m-desc__label">Les détails du motif</h3>
<ul class="m-desc__details">
{details}
</ul>
<p class="m-desc__kicker">L'art de vivre MURELLE</p>
<h2 class="m-desc__title">{escape(m['titre_vie'], quote=False)}</h2>
<p>{escape(m['vie'], quote=False)}</p>
<h3 class="m-desc__label">Idéal pour</h3>
<ul class="m-desc__rooms">{pieces}</ul>
<h3 class="m-desc__label">Sur mesure</h3>
<p>{escape(m['nom'], quote=False)} est imprimé à la commande, aux dimensions de votre mur. Le prix se calcule au mètre carré, à partir de la surface du mur arrondie au mètre carré supérieur, et s'affiche avant l'ajout au panier.</p>
<ul class="m-desc__finishes">
<li><strong>Signature</strong> Finition mate, notre recommandation ; se pose avec une colle pour papier peint.</li>
<li><strong>Adhésive</strong> Dos adhésif ; se pose sans colle.</li>
</ul>
<p class="m-desc__note">Fabriqué selon vos dimensions, ce papier peint n'est ni repris ni échangé, sauf défaut.</p>
<p class="m-desc__more">{m['liens']}</p>
<p class="m-desc__signature">{escape(m['signature'], quote=False)}</p>
</div>"""


if __name__ == "__main__":
    out = os.path.join(ICI, "2026-12-01")
    os.makedirs(out, exist_ok=True)
    for m in MOTIFS:
        with open(os.path.join(out, m["handle"] + ".html"), "w", encoding="utf-8") as f:
            f.write(html(m) + "\n")
    print(len(MOTIFS), "descriptions écrites dans", out)
