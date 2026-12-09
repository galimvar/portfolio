# Identité visuelle et expérience

Ce document consigne les décisions de design validées par Rémy. Il sert de référence pour coder les styles (`src/styles/tokens.css`) et l'expérience de visite.

Maquettes : canevas « Portfolio · pistes visuelles » (privé), écrans D1, D2 et D3.

## Concept

> Pendant plus de 10 ans, j'ai conçu des expériences pour les autres (jeux de société, animation, escape games, jeu de rôle). Aujourd'hui, je les code.

Le portfolio se parcourt comme **une partie de jeu de rôle**. Le visiteur est le joueur et Galimvar, le mage de bataille de Rémy, est le maître du jeu. Chaque section est une scène qui se déroule dans un lieu, et une carte relie ces lieux.

Pistes explorées puis écartées : la BD (B) et l'escape game en vert sous-bois (C). De C, on garde l'idée d'un parcours en plusieurs étapes.

## Deux modes, un seul contenu

|            | Mode aventure                                           | Accès direct                       |
| ---------- | ------------------------------------------------------- | ---------------------------------- |
| Pour qui   | le visiteur qui veut vivre l'expérience                 | le recruteur pressé                |
| Par défaut | sur choix du visiteur, à l'écran d'ouverture            | **oui**, tant qu'il n'a pas choisi |
| Navigation | six chapitres (scène + lieu), carte entre les chapitres | noms de section classiques         |
| Galimvar   | au premier plan, il guide la partie                     | en retrait, il propose l'aventure  |

Règles :

- **Même contenu, mêmes URL** dans les deux modes. L'aventure est une couche de mise en scène, pas un second site.
- Un interrupteur « Accès direct / Mode aventure » reste visible en permanence. Le choix du visiteur, fait à l'écran d'ouverture ou avec l'interrupteur, est mémorisé pour sa prochaine visite.
- Dès le premier écran du mode aventure, le nom, le métier et un bouton « Je préfère l'accès direct » sont visibles.
- Aucun contenu n'est jamais bloqué : rien n'est verrouillé, et chaque chapitre reste accessible d'un clic.
- **Même contenu, découvert pas à pas en aventure** (#80, maquette validée par Rémy le 4 décembre 2026) : en accès direct, les six chapitres sont dans la page. En aventure, la page se lit comme un livre-jeu, voir « Chapitres à découvrir ».

## Chapitres

| #   | Scène                    | Lieu                    | Section (accès direct) |
| --- | ------------------------ | ----------------------- | ---------------------- |
| 1   | La rencontre             | L'auberge               | Accueil                |
| 2   | Les origines             | Le village natal        | Profil                 |
| 3   | Les pouvoirs             | La tour du mage         | Compétences            |
| 4   | Les exploits             | Le panneau de la guilde | Projets                |
| 5   | Les questions            | Le temple de l'oracle   | FAQ                    |
| 6   | La suite de l'aventure ? | La porte du village     | Contact                |

Le chapitre 6 est une fin ouverte : le prochain chapitre s'écrit avec la personne qui prend contact.

### Chapitres à découvrir

En aventure, seuls les chapitres **découverts** sont dans la page. Rien n'est verrouillé : tout est seulement inexploré.

- **Découvert** = l'auberge, les chapitres déjà parcourus, et le chapitre vers lequel le visiteur se rend (le `#chapitre` de l'adresse). Il n'y a pas de seconde liste mémorisée : « Recommencer l'aventure », qui oublie les chapitres parcourus, referme la page sur l'auberge.
- Un chapitre se découvre par « Chapitre suivant », la navigation ou la carte, avec le voyage. Un lien direct (`/#contact`, le retour d'une page projet) ouvre le chapitre visé.
- Un chapitre non découvert porte l'attribut `hidden` : ni visible, ni lu par les lecteurs d'écran. Le défilement s'arrête au dernier chapitre découvert, et c'est lui qui devient la section active en bas de page.
- **La fin de la page** (variante B) : sous le « Chapitre suivant » du dernier chapitre découvert, un sentier en pointillés dorés s'efface peu à peu, avec « La route continue, au-delà de la brume… ». Pas de brume dessinée sur la page : une bande de brume en travers faisait bizarre, elle reste réservée à la carte. Rien n'y est cliquable.
- **L'apparition** : le chapitre arrive en fondu, en montant de 24 px. Le plus souvent, elle se joue derrière la carte du voyage. Avec le mouvement réduit, il est là d'un coup.
- Un visiteur qui n'a pas encore choisi de mode, et donc le robot de Google, voit la page complète en accès direct.

## Carte et voyage

- La carte apparaît **entre deux chapitres** : le sentier se dessine jusqu'au lieu suivant (environ 2 secondes), puis la scène commence.
- **Le voyage** (maquettes I1, I2, I3) :
  - **Déclenché par un choix du visiteur** : un lien de la navigation, un lieu de la carte, ou le bouton « Chapitre suivant » en fin de chapitre. Jamais au défilement libre : on ne coupe pas la lecture.
  - **Une seule fois par lieu** : vers un chapitre déjà parcouru, on y va directement. Pas de voyage en accès direct, ni avec le mouvement réduit.
  - **En plein écran** : la carte à l'encre, le chemin qui s'écrit du chapitre en cours au chapitre choisi (2 s pour un tronçon), la lueur or qui s'allume à l'arrivée, Galimvar et sa réplique (écrites avec la visite guidée, #51), une fine barre or qui se remplit, et « Passer le voyage » toujours visible (Échap aussi).
  - **Un saut de plusieurs chapitres** trace tout le trajet, en accélérant pour durer au plus 2,5 s. En remontant la carte, les chemins s'écrivent depuis leur fin.
  - **Le lien fait son travail tout de suite** : la page part vers le chapitre derrière la carte, son décor est déjà en place quand la carte s'efface. Le voyage ne retarde jamais le contenu.
- **« Chapitre suivant »** à la fin de chaque chapitre (sauf le dernier, une fin ouverte) : une carte « En route vers… » en aventure, un lien « Section suivante » en accès direct. Même contenu, même adresse.
- Elle reste aussi **accessible en permanence**, par Galimvar (voir « Galimvar, point d'entrée de l'aventure »). Une fois ouverte, elle se comporte comme une boîte de dialogue : le focus est piégé dedans, Échap la ferme, et le focus revient au bouton qui l'a ouverte.
- **Le style** (maquettes H1, H2) : une **vieille carte parcheminée, dessinée à l'encre** (`public/map/carte-encre.webp`, générée avec Canva d'après les références de Rémy), avec les six lieux et leurs noms. Les chemins ne sont pas dans l'image : ils sont tracés en SVG par-dessus.
- **Les chemins parcourus s'écrivent à l'encre**, l'un après l'autre, à chaque ouverture (`stroke-dashoffset`). La suite du voyage reste en pointillés pâles.
- **Un point de lumière turquoise** sur chaque chapitre parcouru, **une lueur or qui pulse** sur le chapitre en cours, avec Galimvar et « Vous êtes ici ». Un compteur : « n chapitres parcourus sur 6 ».
- **Parcouru** = une section réellement lue (devenue la section active), mémorisée d'une visite à l'autre. Sauter directement aux projets ne compte pas le profil comme lu.
- Chaque lieu est un lien invisible posé sur son dessin, avec un nom complet (« Chapitre 3 · La tour du mage · vous êtes ici »). Un clic ferme la carte et mène au chapitre.
- **Sur téléphone** (moins de 40rem), une **carte verticale** du même pays la remplace (`public/map/carte-verticale.webp`, dessinée par Rémy, #66) : mêmes lieux, mêmes chemins à l'encre, mêmes liens invisibles, Galimvar « Vous êtes ici » au-dessus de son lieu. Sa teinte est harmonisée avec la carte horizontale (même moyenne et même contraste par couleur), pour qu'un téléphone tourné ne change pas d'ambiance. La liste des chapitres a disparu : la carte elle-même est cliquable. Le voyage utilise aussi la carte verticale. Le champignon y pousse au coin de la forêt, côté village, dégagé du lien du village, sur une cible un peu plus petite (44 px).
- **Le brouillard** (variante C, #80) : en aventure, toute la carte est sous une brume faite de bouffées. Chaque bouffée appartient au lieu le plus proche, ce qui découpe la carte en six régions. Une région découverte est dégagée, avec toujours une zone claire autour de son lieu. Quand le voyage mène à un nouveau lieu, sa région se dissipe (`opacity` et `scale`), et la brume dérive très lentement, par régions, sauf avec le mouvement réduit. Même calcul sur la carte verticale. Le champignon secret est caché dans la région du village natal : il n'apparaît qu'une fois le village découvert.
- **Une seule carte dans la page** : le hook `useMediaQuery` choisit le dessin (`useMapLayout`), plutôt que deux cartes dont une cachée en CSS. Une seule image téléchargée, et pas de liens en double pour le clavier.

## En-tête et navigation

- L'en-tête est **collant** sur tous les écrans : il reste en haut pendant le défilement.
- Le lien de la section en cours de lecture est souligné en or et annoncé aux lecteurs d'écran (`aria-current="location"`).
- **En aventure, les chapitres inexplorés restent dans le sommaire, en retrait** (variante B, #80) : leur nom est plus pâle, précédé d'un petit ◌, et un lecteur d'écran entend « inexploré ». Un clic les découvre, avec le voyage.
- Sous 60rem, la navigation devient **compacte** : un bouton « Menu » affiche les liens et l'interrupteur de mode, qui ne tient plus sur la première ligne. Échap ferme le menu et rend le focus au bouton, et choisir un lien le ferme.

## Ambiances

Chaque lieu de l'aventure a son propre **décor animé**, affiché derrière le contenu. Les décors n'existent qu'en **mode aventure** : l'accès direct reste épuré.

**Un décor est immersif** (décision du 4 décembre 2026, #92) : on doit se sentir dans le lieu, pas devant un fond. Chaque décor est un **tableau peint** (généré avec ChatGPT dans le style de Galimvar, puis retouché), animé par des **couches de lumière** en CSS. Le texte reste lisible grâce à un voile, et non à un décor discret.

| Chapitre                     | Lieu                    | Ambiance                                                                                            | Interaction                                                             |
| ---------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1 · La rencontre             | L'auberge               | Le coin du barde et la fenêtre sur la route, la nuit, aux chandelles                                | La bougie de la table vacille quand la souris s'approche                |
| 2 · Les origines             | Le village natal        | Un village du bocage en fin d'après-midi, nuages, oiseaux, branches de chêne aux bords              | Les branches bougent avec le vent et la souris, et perdent des feuilles |
| 3 · Les pouvoirs             | La tour du mage         | Le cabinet du mage à l'heure bleue, grimoires mi-magiques mi-dev, un sceau de runes sur la fenêtre  | Les runes du sceau s'allument au passage de la souris                   |
| 4 · Les exploits             | Le panneau de la guilde | Le mur des quêtes la nuit, entre deux torches, avec un tableau Kanban et un bug bounty              | Les torches s'embrasent quand la souris approche                        |
| 5 · Les questions            | Le temple de l'oracle   | Un temple à ciel ouvert au bord d'une falaise, la nuit, une constellation en accolades              | Une étoile filante quand une question s'ouvre, ou au clic dans le vide  |
| 6 · La suite de l'aventure ? | La porte du village     | Depuis la porte ouverte, un chemin dans le bocage jusqu'à l'horizon : la nuit laisse place à l'aube | Le soleil se lève à l'arrivée dans le chapitre                          |

Règles :

- **Le décor change pendant le voyage** sur la carte, entre deux chapitres. En attendant que le voyage existe (v0.5), il change avec la section en cours de lecture, par un fondu.
- **Sur mobile, le toucher remplace la souris** : la flamme vacille là où l'on touche, une étoile filante part du doigt.
- **Performance** : CSS en priorité, en animant uniquement `transform` et `opacity`. Chaque décor n'est téléchargé que lorsqu'il est affiché. Le reste de l'aventure aussi (#103) : le menu de Galimvar et sa carte, la visite guidée, ses répliques, le voyage, les mini-jeux et la collection forment un seul fichier (`adventureParts.js`), téléchargé la première fois que l'aventure en a besoin ; l'accès direct ne le reçoit jamais. Au démarrage, avant que React n'affiche quoi que ce soit, le tableau du décor où arrive le visiteur est demandé en priorité (`preload.js`) : la nuit pour la porte du village, rien en accès direct ni sur une page projet.
- **Lisibilité** : le tableau est composé avec une zone calme là où vit le texte (à gauche sur ordinateur), et un voile d'encre la renforce. Contraste AA (4,5:1) mesuré sur le décor, texte masqué, pour chaque texte de la section, sur ordinateur, grand écran et téléphone.
- **Un tableau couvre l'écran** comme `background-size: cover`, dans une boîte aux proportions de l'image (`painting.module.css`, unités de conteneur `cqw`/`cqh`). Tout ce qui s'y pose (lueurs, objets secrets) est placé en % du tableau et reste sur son point peint, quel que soit l'écran. Sur téléphone, le cadrage montre le milieu droit du tableau (`--focus-x: 0.62`).
- **`prefers-reduced-motion`** : les décors restent immobiles, et les interactions sont désactivées.
- Tant qu'un décor n'est pas construit, la nuit étoilée le remplace.

### L'auberge

Tableau `public/ambiances/inn/tavern.webp` (1672 × 941, 127 Ko), piste « barde + fenêtre » choisie parmi quatre (#92).

- **Ce qui vit** : les sept flammes peintes (lanterne, étagère, rebord de la fenêtre, table) vacillent chacune à son rythme ; une lueur chaude respire sur les murs ; la lune luit, les étoiles et les fenêtres du village scintillent ; de la poussière dorée monte dans la lumière. La bougie de la table vacille plus fort quand la souris approche.
- **Le luth est dans le tableau** : découpé dans le tableau d'origine avec son ombre (`lute.webp`), posé sur un tableau d'où il a été retiré. Gagné, il quitte vraiment l'auberge. La chaise reste devant lui.
- **Voile** : un dégradé d'encre de gauche à droite sur ordinateur (92 % → transparent à 72 % de la largeur), sur toute la largeur sur téléphone. Mesuré : au moins 4,6:1 pour le texte le plus fragile, au pire pixel.
- **En-tête** : en aventure, un voile d'encre à 88 % flouté (`backdrop-filter`), à 92 % là où le flou n'existe pas : le décor se devine dessous, et les liens restent lisibles (6,4:1) quand le contenu défile sous l'en-tête.
- Mouvement réduit : un tableau immobile, ses lumières allumées mais fixes, sans poussière.

### Le village natal

Tableau `public/ambiances/village/village.webp` (1672 × 941, 171 Ko) : un village **inspiré du bocage du nord Loire-Atlantique** (haies, chênes, maisons de pierre aux toits d'ardoise, clocher), en **fin d'après-midi** (#16). Un ciel bleu clair aurait mis le texte autour de 2:1 ; la lumière dorée rasante garde un ciel bleu profond en haut, et la suite du voyage reste cohérente : nuit à l'auberge, journée au village, aube à la porte.

- **Ce qui vit** : la lumière du soleil couchant respire ; de doux nuages dérivent ; deux vols d'oiseaux (silhouettes SVG) traversent le ciel de temps en temps ; du pollen doré flotte au-dessus du pré.
- **Les branches de chêne** (`branch.webp`, un calque détouré, retourné pour le coin droit) pendent des coins hauts de l'écran, aussi larges que la marge à côté de la colonne de texte, un peu plus : elles encadrent le texte sans le couvrir. Elles se balancent autour de leur point d'attache, plus fort quand la souris (ou le doigt) approche, et perdent des feuilles quand on les secoue (`leafFall.js` : au plus une feuille toutes les 400 ms, six à la fois par branche). Deux feuilles tombent aussi d'elles-mêmes, de temps en temps.
- **Voile** : la colonne du contenu (`--container-max`), à 80 %, fondue sur ses bords. Sur grand écran, le village brille dans les marges, autour du texte ; sur un écran plus petit, il transparaît sous le voile. Sur téléphone, un voile à 72 % sur toute la largeur, cadré sur l'église. Mesuré, texte masqué, ligne par ligne : au moins 4,5:1 au pire pixel.
- Mouvement réduit : un tableau immobile, branches au repos, sans nuages, oiseaux, pollen ni feuilles.

### La tour du mage

Tableau `public/ambiances/tower/tower.webp` (1672 × 941, 139 Ko) : le **cabinet du mage** au sommet de la tour, à **l'heure bleue** (#14). Le voyage suit le jour : nuit à l'auberge, fin d'après-midi au village, crépuscule à la tour. Les **références dev** passent par des symboles, jamais par du texte (un générateur d'images écrit mal) : grimoires marqués `{ }`, `</>` et d'un arbre de nœuds, canard en plastique, console portable, lanterne à l'envahisseur pixelisé, bannière à l'icône de branche, parchemin en organigramme, tasse `</>`.

- **Ce qui vit** : les bougies et la lanterne vacillent ; les pages du grimoire ouvert respirent d'une lueur bleue ; le café fume ; les symboles `{ }`, `</>` et l'arbre brillent tour à tour ; une poussière dorée et turquoise flotte dans la lumière.
- **Le sceau de runes** : douze runes du Futhark, dessinées en SVG (`runeGlyphs.js` : pas de police runique sur beaucoup de téléphones), sur la vitre de droite, dans la marge à côté des cartes. L'anneau tourne en 2 minutes, l'étoile turquoise en sens inverse. Une rune **s'allume** quand la souris (ou le doigt) passe à moins de 90 px (`runeGlow.js`, lueur linéaire), en 0,2 s, puis **s'éteint doucement** en 2,5 s une fois le pointeur parti (transition CSS, sans état React).
- **Le cercle gravé au sol** reste un détail peint : en bas à droite, il est caché par le portrait de Galimvar.
- **Le cube-casse-tête** est peint sur le rebord de la fenêtre, à côté d'une bougie, et découpé comme le luth (une version du tableau sans cube, retouchée par zone).
- **Voile** : la colonne du contenu à 80 %, fondue sur ses bords ; 78 % sur téléphone, cadré sur le bord droit du tableau (la fenêtre et son sceau). Mesuré, texte masqué, ligne par ligne : au moins 4,7:1 au pire pixel.
- Mouvement réduit : un tableau immobile, ses lumières fixes, le sceau au repos, sans fumée, poussière ni runes qui s'allument.

### La guilde

Tableau `public/ambiances/guild/guild.webp` (1672 × 941, 163 Ko) : le **mur des quêtes** de la guilde des aventuriers, **la nuit** (#15). Au centre, un grand panneau de bois vide : les cartes projets, des parchemins, ont l'air d'y être épinglées. Les clins d'œil dev sont sur les bords, sans texte : à gauche, un **tableau à trois colonnes** (plus de notes dans la première que dans la dernière : à faire, en cours, fait) ; à droite, un **bug bounty** (l'avis de recherche d'un insecte, sa bourse de pièces) et un insecte cloué sur un bouclier, comme un monstre vaincu.

- **Ce qui vit** : les deux torches, sur les bords, à côté des cartes. Leur flamme ondule, leurs braises montent en ondulant et s'éteignent, sans passer sous les cartes.
- **Les torches s'embrasent** quand la souris (ou le doigt) approche, à moins de 280 px : la lueur grandit, un cœur de flamme clair apparaît, dix braises de plus s'envolent. Leur chaleur (`torchHeat.js`) monte en 150 ms et retombe en 1,5 s : elle suit sa cible par une approche exponentielle, la même quelle que soit la cadence des images.
- **Voile** : la colonne du contenu à 85 %, fondue sur ses bords ; 75 % sur téléphone, cadré sur le bord droit du tableau (une torche, le bug bounty). Mesuré, texte masqué, ligne par ligne : au moins 5,4:1 au pire pixel.
- **Le voile n'est jamais plus étroit que la colonne et ses fondus** (guilde, tour, village) : sur un écran plus petit, les fondus sortent de l'écran, et le texte près d'une torche ou d'un symbole lumineux garde tout le voile.
- Mouvement réduit : un tableau immobile, les torches allumées mais fixes, sans braises, et elles ne s'embrasent pas.

### Le temple de l'oracle

Tableau `public/ambiances/oracle/oracle.webp` (1672 × 941, 160 Ko) : un **temple à ciel ouvert** au bord d'une falaise, **la nuit**, sous la Voie lactée (#12). Le voyage suit le jour : après le crépuscule de la tour et la nuit de la guilde, la nuit profonde. Le temple est à droite, le ciel vide à gauche, au-dessus des questions. Le clin d'œil dev est dans le ciel : une **constellation en accolades** `{ }`.

- **Ce qui vit** : les étoiles scintillent, chacune à son rythme ; les étoiles des accolades luisent en vague, l'une après l'autre ; la mer de brume dérive dans la vallée, en deux couches (la plus proche va plus loin et plus vite) ; l'encens fume sur le trépied ; les bougies vacillent ; un reflet glisse sur l'eau du bassin.
- **L'oracle répond par une étoile filante** : quand une question s'ouvre, une étoile traverse le ciel, en haut à droite ; et au clic (ou au toucher) **dans le vide**, elle part de l'endroit même du clic. Dans le vide : sur aucun contenu, ni à utiliser (lien, bouton, champ…) ni à lire (titre, paragraphe, image…) ; seulement l'espace autour (`voidClick.js`). Trois étoiles au plus en même temps : une rafale de clics ne remplit pas le ciel.
- **Voile** : la colonne des questions à 80 %, fondue sur 6rem ; sur téléphone, plus large que l'écran, il couvre tout, cadré sur la droite du tableau (le temple et son feu). Mesuré, texte masqué, ligne par ligne : au moins 5,3:1 au pire pixel.
- Mouvement réduit : un tableau immobile, ses lumières fixes, sans brume qui dérive, sans fumée, et sans étoile filante.

### La porte du village

Deux tableaux de la même scène, `public/ambiances/sunrise/night.webp` (160 Ko) et `dawn.webp` (184 Ko), 1672 × 941 (#17). On est juste derrière la **porte du village** grande ouverte : une arche de pierre, deux battants de bois, deux lanternes. Par l'ouverture, un chemin de terre serpente dans le bocage jusqu'à l'horizon, où le soleil se lève. C'est le village natal du chapitre 2 : l'aventure repart de chez soi, et la suite reste à écrire.

- **Deux tableaux au pixel près** : l'aube, générée d'abord, puis la même image redemandée de nuit. Décalage mesuré entre leurs contours : 0 à 1 px. Seuls quelques nuages changent de forme, ce qui passe pour des nuages qui bougent.
- **Le soleil se lève à l'arrivée** (décision du 8 décembre 2026) : la nuit reste 1,5 s, puis s'efface sur l'aube en 10 s, une fois, à chaque arrivée dans le chapitre. Le défilement n'était pas possible : le chapitre Contact est le dernier et il est court, la page ne défile presque plus une fois qu'on y est (environ 110 px en 1280 × 800, 0 en 1920 × 1080).
- **Ce qui vit** : la nuit, les étoiles scintillent et les lanternes vacillent ; elles s'effacent avec elle (les lanternes sont éteintes sur le tableau de l'aube). À l'aube, la lueur du soleil monte un peu puis respire, et une brume rose dérive sur les prés.
- **Voile** : seulement sous la colonne du texte, à 70 %, fondu sur 4rem. Le formulaire est un parchemin opaque : pas de voile derrière lui, le ciel reste clair autour. 75 % sur tout l'écran sur téléphone. Mesuré, texte masqué, ligne par ligne, à l'aube : au moins 5,1:1 au pire pixel.
- Mouvement réduit : directement l'aube, un tableau immobile.

## Écran d'ouverture

**Le choix du mode** (#18, maquette validée par Rémy le 4 décembre 2026, textes dans `src/content/opening.js`) :

- À la **première visite sur la page d'accueil**, une boîte de dialogue demande « Comment voulez-vous visiter ? », au vouvoiement : personne n'est encore entré dans le jeu de rôle. Deux cartes de même taille : **Accès direct** à gauche (turquoise, « Voir le portfolio »), pour que le recruteur pressé trouve sa porte en premier, et **L'aventure** à droite (or, portrait de Galimvar et son halo, « Commencer l'aventure »). Sur téléphone, l'une sous l'autre, compactes.
- **Derrière, la page complète en accès direct**, assombrie et floutée. Tant que le visiteur n'a pas choisi, le mode affiché est l'accès direct : c'est aussi ce que voient les robots des moteurs de recherche, qui ne cliquent jamais.
- **Échap choisit l'accès direct**, le chemin le plus court vers le contenu.
- **Jamais sur un lien direct** (`/#contact`, `/projets/:slug`) : il ouvre ce qu'il vise, en accès direct. Jamais non plus pour un visiteur qui a déjà choisi.
- Le choix est **mémorisé**, et rien ne l'est tant qu'il n'est pas fait. L'interrupteur de l'en-tête et « Passer en accès direct » de Galimvar comptent aussi comme un choix.

**La première scène de l'aventure** (#18, prototype validé par Rémy le 4 décembre 2026, textes dans `src/content/opening.js`) :

- Juste après le choix de l'aventure, un **parchemin couvre tout l'écran**, un **cercle runique** tracé à l'encre en son centre. Images : `public/opening/parchment.webp` et `public/opening/seal.webp`, générées par Rémy avec ChatGPT, le sceau détouré (le blanc devient transparent).
- **Galimvar parle**, au tutoiement : on vient d'entrer dans le jeu de rôle. « Bienvenue, voyageur. Je suis Galimvar, grand mage de bataille en Pangée… Prêt ? » Pendant ce temps, l'or des runes respire doucement. Sur téléphone, sa bulle seule.
- **« Que l'aventure commence ! »** : Galimvar passe en incantation, le cercle s'embrase en or, puis **le parchemin brûle depuis le cercle jusqu'aux bords** et dévoile le premier chapitre. Des flammes dressées vers le haut longent le bord, des papiers incandescents s'en détachent, avec des braises, de la fumée et un halo de chaleur. Environ 2,8 secondes du clic au chapitre.
- **« Passer » et Échap** terminent la scène à tout moment. À la fin, le focus va au contenu (`<main>`).
- **Mouvement réduit** : Galimvar parle quand même, puis le parchemin s'efface en fondu, sans feu.
- **Une seule fois** : au premier choix de l'aventure sur l'écran d'ouverture. L'interrupteur de l'en-tête ne la rejoue pas.
- **Une chose à la fois** : le portrait de Galimvar, la visite guidée et les répliques des chapitres attendent la fin de la scène.
- **Après le feu, Galimvar s'excuse** au lieu de se présenter une deuxième fois, en deux bulles lues à son rythme : choqué, « WOW ! Désolé, j'ai failli te brûler les sourcils ! » (bouton « Plus de peur que de mal »), puis il reprend la parole : « Bon… attaquons les choses sérieuses : je te fais visiter ? ». Si le visiteur a passé la scène avant le feu, ou en mouvement réduit, la proposition habituelle revient.
- **Seulement `transform` et `opacity`** : le parchemin est un immense anneau dont le trou, au bord déchiré, est sous le cercle. Le feu agrandit l'anneau (`scale`), si bien que le trou s'élargit jusqu'à dépasser les coins de l'écran. Le sceau existe en trois exemplaires aux filtres fixes (encre, or qui respire, or embrasé) dont seule l'opacité change. La géométrie est dans `src/opening/fireGeometry.js`.
- **Chargée à la demande** : un visiteur en accès direct ne télécharge ni le code de la scène ni ses images. Le code est préchargé pendant que l'écran de choix s'affiche.

## Galimvar, point d'entrée de l'aventure

En mode aventure, un seul élément flotte à l'écran : **le portrait de Galimvar, en bas à droite** (84 px, 64 px sur téléphone), entouré d'un halo turquoise : son **armure de mage**, qui pulse lentement. Au clic, il ouvre un petit menu :

- **Carte** : ouvre la carte de l'aventure (#49) ;
- **Objets trouvés** : affiche les objets secrets découverts (n / 3) (#52) ;
- **Revoir la visite guidée** (#51) ;
- **Recommencer l'aventure** : oublie la progression (chapitres parcourus, et plus tard la visite et les objets trouvés) et ramène à l'auberge, pour revivre l'expérience de zéro ;
- **Passer en accès direct**.

Chaque entrée arrive avec l'issue de sa fonctionnalité : le menu n'affiche jamais un bouton qui ne mène nulle part.

- **Sur ordinateur, un arc de sorts** (maquette F3) : des boutons ronds en éventail autour du portrait, avec un libellé court sous chacun. Les sorts jaillissent du portrait à l'ouverture.
- **Sur téléphone, un panneau qui monte du bas** (maquette F5) : de grandes lignes avec le libellé complet, sous le pouce.
- Un **bouton qui déplie une liste** (`aria-expanded`, `aria-controls`), pas un `role="menu"` : pour quatre actions, de vrais boutons suffisent, sans le comportement clavier complexe d'un menu d'application.
- Échap ferme le menu et rend le focus au portrait ; un clic ailleurs le ferme aussi ; choisir une entrée le ferme.
- Le bas de la page garde une marge, pour que le portrait ne cache jamais le dernier lien.

**La visite guidée** (maquettes J1 à J4, #51) :

- **Galimvar la propose** à la première visite en mode aventure (« Oui, guide-moi » / « Non merci »). Terminée, refusée ou passée, elle n'est plus proposée ; « Revoir la visite guidée » la relance, « Recommencer l'aventure » la proposera de nouveau.
- **Cinq étapes sur l'interface** : l'interrupteur de mode, les chapitres (le bouton « Menu » sur téléphone), « Chapitre suivant », le menu de Galimvar, puis « À toi de jouer ». Un **projecteur** assombrit la page sauf l'élément commenté, entouré d'un halo or. Suivant, Précédent, Passer la visite, et Échap.
- **Une réplique par chapitre**, dite une seule fois : dans la bulle du voyage s'il y en a un, sinon à la première arrivée dans le chapitre, dans une bulle qui ne bloque rien, disparaît seule et se ferme d'un clic.
- **Les expressions** : dix bustes entiers (neutre, crâneur, parle, rire, colère, choqué, clin d'œil, sceptique, incantation, gêné), générés avec ChatGPT, détourés, dans `public/galimvar/expressions/`. Galimvar se tient sur le bord bas de l'écran, à gauche de sa bulle ; sur téléphone, seule la bulle s'affiche.
- **Les textes** sont dans `src/content/galimvarLines.js`, écrits par Rémy.

Les bulles de la visite guidée partent de ce même portrait. Le bouton a un nom accessible (« Menu de Galimvar »). L'interrupteur de mode reste aussi visible dans l'en-tête.

- Un bouton « Passer le voyage » est toujours présent.
- Avec `prefers-reduced-motion`, il n'y a pas d'animation.
- Sur ordinateur, la carte est illustrée. Sur mobile, elle devient un sentier vertical.
- Chaque lieu est un vrai lien, accessible au clavier et annoncé par les lecteurs d'écran (`aria-current="step"` sur l'étape en cours).

## Cartes de projets

Base : les cartes des maquettes D1 (accès direct) et D2 (mode aventure).

|          | Accès direct                        | Mode aventure                              |
| -------- | ----------------------------------- | ------------------------------------------ |
| Fond     | Surface sombre, bordure             | Parchemin clair, accents en or bruni       |
| Contexte | « Projet d'école · En équipe de 4 » | « Quête académique · Compagnie de 4 »      |
| Contenu  | titre, phrase, technologies, liens  | **les mêmes**, seuls les libellés changent |

- **Pas d'image sur les cartes** : la carte commence par le contexte et le titre. Les captures vivent sur la page projet, où elles ont la place d'être lues.
- **Liens** : d'abord un bouton plein « Voir le projet → » (« Lire la quête → » en aventure) vers la page projet, l'action principale de la carte. Puis « Code » (GitHub) et « Démo », seulement quand ils existent, en liens simples. Seul le bouton mène à la page : la carte entière n'est pas cliquable.
- **Taille de l'équipe en toutes lettres**, sans icône :

  | Projet           | Accès direct                        | Mode aventure                         |
  | ---------------- | ----------------------------------- | ------------------------------------- |
  | École, en équipe | « Projet d'école · En équipe de n » | « Quête académique · Compagnie de n » |
  | École, seul      | « Projet d'école en solo »          | « Quête académique en solo »          |
  | Personnel        | « Projet personnel »                | « Quête personnelle en solo »         |

  Un projet personnel est toujours un projet solo : un test d'intégrité des données le vérifie.

## Page projet

Maquettes E1 (accès direct) et E2 (mode aventure), à l'adresse `/projets/:slug`.

De haut en bas :

1. **Retour à la liste**, en haut et en bas de la page.
2. **En-tête** : contexte, titre, phrase de la carte, technologies, boutons « Voir le code » et « Voir la démo » quand ils existent.
3. **Captures** avant les textes : un recruteur regarde d'abord les images. La capture ordinateur en grand, la capture téléphone à côté, chacune avec une légende.
4. **Quatre blocs de texte**, affichés seulement s'ils sont rédigés :

   | Champ         | Accès direct       | Mode aventure              |
   | ------------- | ------------------ | -------------------------- |
   | `description` | Le projet          | La quête                   |
   | `role`        | Mon rôle           | Mon rôle dans la compagnie |
   | `challenge`   | La difficulté      | L'épreuve                  |
   | `learned`     | Ce que j'ai appris | La récompense              |

5. **Projet précédent / suivant** (« Quête précédente / suivante » en aventure), dans l'ordre d'affichage des projets. La liste **boucle** : après le dernier projet vient le premier. Un projet seul n'a pas de voisin. Venu d'une liste filtrée, on ne parcourt que **les projets du filtre**. Une adresse bricolée dont le projet n'est pas dans le filtre (`/projets/viassist?tag=python`) affiche le projet, sans voisins.

- **Le filtre suit le visiteur** dans l'adresse : la carte mène à `/projets/viassist?tag=react`, précédent et suivant gardent le `?tag`, et le retour mène à `/?tag=react#projets`, la liste filtrée.

- **Les captures** : prises sur les applications réelles, lancées avec leurs données de démonstration. Une capture ordinateur (1280 × 800) et une capture téléphone (375 × 812, en double densité) par projet, en WebP dans `public/projects/`. Chacune a un texte alternatif qui décrit ce qu'elle montre, ses dimensions déclarées et une légende. Pas de capture téléphone pour une application qui n'est pas adaptée au mobile (AdaRemise), ni de capture pour un projet sans interface (API Pokémon, Adalgo).
- **Les textes** : 2 à 4 phrases par bloc (600 caractères au plus), écrits à la première personne. « Mon rôle » n'existe que pour les projets d'équipe : il distingue ce que Rémy a codé de ce que l'équipe a fait. Des tests d'intégrité vérifient ces règles.
- En accès direct, les textes sont des cartes sombres. En mode aventure, toute la page est **un seul parchemin**, le récit de la quête, avec le chapitre en surtitre et « Retour au panneau de la guilde ».
- L'onglet du navigateur porte le nom du projet.
- Un projet inconnu affiche « Projet introuvable » et le lien de retour.

## Filtres

- **Un seul filtre actif à la fois** : choisir un filtre remplace le précédent, et « Tous » remet à zéro. Avec une sélection de projets, un recruteur pose une question à la fois (« montre-moi le backend »), et le résultat n'est jamais vide.
- **Deux rangées** : d'abord « Tous » et les catégories (Frontend, Backend), en pastilles comme l'interrupteur de mode, en or quand elles sont actives. Ensuite, plus discrètes, les technologies utilisées par au moins un projet, en arcane quand elles sont actives.
- **Les mêmes mots dans les deux modes.**
- **Le filtre vit dans l'URL** (`/?tag=backend#projets`) : un lien filtré se partage et survit au rechargement. Un filtre inconnu dans l'URL est ignoré. Le bouton Retour quitte la page : il n'annule pas les filtres un par un.
- Le nombre de projets affichés est annoncé aux lecteurs d'écran à chaque changement.

## Défilement sur mobile

Le carrousel des maquettes fil de fer est abandonné : avec une sélection de projets et des filtres, une grille montre tout d'un coup d'œil, alors qu'un carrousel cache des projets.

- **Sur ordinateur**, la grille reste.
- **Sur téléphone** (moins de 40rem), les cartes défilent au doigt sur une seule rangée, et s'aimantent sur chaque carte (`scroll-snap`, sans JavaScript). La carte suivante dépasse à droite, pour montrer qu'il y en a d'autres.
- **La barre de défilement est fine**, couleur bordure sur fond transparent, et passe en or au survol. Sur un vrai téléphone, le système la superpose et l'efface de toute façon après le défilement.

## Objets secrets

Trois objets cachés dans le mode aventure (maquettes K1 à K4, L1 à L3).

| Objet                                      | Ce qu'il dit de Rémy                     | Cachette                                                                   | Mini-jeu (issue)                |
| ------------------------------------------ | ---------------------------------------- | -------------------------------------------------------------------------- | ------------------------------- |
| Un luth                                    | la guitare                               | l'auberge (chapitre 1), contre le mur du coin du barde, dans le tableau    | la mélodie oubliée (#58)        |
| Un champignon (un cèpe)                    | l'amour de la nature et de la cueillette | la carte, à l'orée de la forêt, côté village natal, dessiné à l'encre      | la devinette du cueilleur (#59) |
| Un cube-casse-tête ancien (bois et laiton) | le casse-tête pour s'occuper les mains   | la tour du mage (chapitre 3), sur le rebord de la fenêtre, dans le tableau | la rune du casse-tête (#60)     |

- **Caché sans crier** : petit, un peu dans l'ombre, trahi par un scintillement de temps en temps (immobile avec le mouvement réduit). Un vrai bouton, avec un nom.
- **Un objet se mérite** : le clic ouvre son mini-jeu (court, essais illimités, indices de Galimvar après 2 puis 4 échecs, abandon possible). Gagné, l'objet quitte le décor, Galimvar le commente, le compteur « Objets trouvés · n / 3 » avance à côté de son portrait.
- **Les trois trouvés** : une pluie de runes dorées, Galimvar qui éclate de rire avec une réplique inédite, et l'insigne « Maître des secrets » à la place du compteur. Une récompense de mise en scène : aucun contenu n'est réservé au mode aventure.
- **Le luth, la mélodie oubliée** (maquette L1) : trois mélodies fixes de 3, 4 puis 5 notes sur quatre cordes (Mi, La, Ré, Sol, la plus grave à gauche et la plus épaisse). Chaque note est vérifiée dès qu'elle est jouée, comme au jeu « Simon » : à la première fausse note, Galimvar rejoue la même mélodie. Son synthétisé (Web Audio, sans fichier), coupé par défaut. Gagné, Galimvar parle et le visiteur emporte le luth.
- **Le champignon, la devinette du cueilleur** (maquette L2) : une énigme en vers et quatre champignons illustrés, en boutons radio natifs (flèches pour choisir, Entrée ou « Cueillir » pour valider). Un champignon raté reste au choix, marqué « déjà essayé » : chaque essai compte, pour que les indices à 2 puis 4 échecs gardent leur sens. Galimvar commente chaque champignon raté par une réplique qui lui est propre.
- **Le cube, la rune du casse-tête** (maquette L3) : neuf pièces en 3 × 3 (sept à tourner, deux pierres fixes) qui reforment la rune **Raidho ᚱ**, la rune du voyage et le R de Rémy. Une pièce est jugée sur son dessin, pas sur son angle (un trait droit est juste dans deux positions). Le mélange laisse toujours au moins 4 pièces à tourner. Les indices arrivent au nombre de coups, après 20 puis 40. Les pièces disent « bien placée » ou « à tourner » aux lecteurs d'écran. Gagné, le cercle magique de Raidho (illustration de Rémy, `public/secrets/cercle-raidho.webp`) apparaît.
- **Dans un décor peint** (le luth, #92) : c'est le décor qui dessine l'objet, sous sa lumière et son ombre ; le bouton est une zone invisible posée dessus, trahie par le scintillement. Il ne vit pas dans le décor, caché aux lecteurs d'écran, mais dans la page, après le contenu du chapitre. Il passe sous le texte et les liens, qui gardent toujours la main. On ne peut le trouver que pendant que son décor est à l'écran.
- Les objets trouvés sont mémorisés ; « Recommencer l'aventure » les remet en place.
- **Illustrations** : générées avec ChatGPT dans le style de Galimvar, détourées, dans `public/secrets/` (avec les quatre champignons du mini-jeu).
- **Le champignon de la carte est dessiné à l'encre** (#77) : un cèpe à la plume, dans le style de la carte, généré avec ChatGPT. Son blanc est devenu transparent et son trait a pris l'encre brune de la carte (`champignon-encre.webp`) : il se lit comme un détail du dessin, pas comme une icône posée dessus. Dessiné à la moitié de son bouton (28 px sur ordinateur, 22 px sur téléphone), le bouton gardant une cible confortable. Il pousse à l'orée de la grande forêt, **côté village natal** (décision du 8 décembre 2026) : la cueillette, c'est près de la maison, et à l'intérieur de la forêt ou côté tour, il disparaissait dans les hachures des sapins. La collection et le mini-jeu gardent le cèpe en couleur.

## Palette

| Rôle                                  | Nom          | Valeur    |
| ------------------------------------- | ------------ | --------- |
| Fond                                  | Nuit d'encre | `#17141F` |
| Surface                               | —            | `#221D2E` |
| Bordure                               | —            | `#3A3350` |
| Texte principal / cartes claires      | Parchemin    | `#F3E9D2` |
| Texte secondaire                      | —            | `#B9AFC9` |
| Accent principal                      | Or des runes | `#E0B04A` |
| Accent secondaire (aventure, technos) | Arcane       | `#5CC8B5` |
| Accent sur parchemin                  | Or bruni     | `#7A5A12` |

Le vert sous-bois de la piste C est abandonné. La nature reviendra par les objets secrets.

## Typographie

- **Titres : Cinzel**, en capitales uniquement. Réservée aux titres, labels et navigation, jamais aux paragraphes.
- **Texte : Alegreya Sans.**

## Favicon

Piste A, validée (#84) : **la rune Raidho** (ᚱ, le voyage, et R pour Rémy), la même que celle du cube-casse-tête, en or des runes (`#E0B04A`) sur une pierre d'encre (`#17141F`), un carré aux coins arrondis. Contraste d'environ 8,6:1, lisible sur un onglet clair comme sombre : sur un onglet sombre, la pierre se fond dans l'onglet, mais la rune reste nette.

- `public/favicon.svg` : la rune en tracé, sans police (un favicon SVG ne charge pas de police web).
- `public/favicon.ico` : 32 px, pour les navigateurs qui ne lisent pas le SVG.
- `public/apple-touch-icon.png` : 180 px, carré plein sans coins arrondis, car l'écran d'accueil du téléphone arrondit lui-même.
- Écartées : la rune dans un cercle de sceau (trop petite en 16 px), les initiales « R L » (une tache en 16 px), la rune seule sans fond (fragile sur onglet clair).

## Aperçu de partage

Piste B, validée (#105) : quand on partage un lien du portfolio (LinkedIn, Slack, messagerie), l'aperçu montre **la taverne de l'auberge** derrière un voile d'encre, côté texte. On y lit « Portfolio · une aventure à découvrir » en arcane, le nom en Cinzel parchemin, un filet d'or, « Développeur web fullstack » en arcane et l'URL. À droite, l'avatar de Galimvar est cerclé d'or.

- `public/share/portfolio.jpg` : 1200 × 630, l'aperçu de l'accueil et des projets sans capture.
- `public/share/projects/<slug>.jpg` : le haut de la capture desktop du projet, recadré en 1200 × 630.
- Titre d'un aperçu de projet : « Projet · Rémy Lagarre ». Description : la phrase de sa carte, coupée entre deux mots avec « … » au-delà de 155 caractères.
- Écartée : la piste sobre (rune Raidho en grand sur fond d'encre), plus discrète dans un fil d'actualité.

## Typographie des contenus

Décidée à la relecture finale (#117) : tous les textes affichés suivent la typographie française.

- **Apostrophe typographique** `’`, jamais l'apostrophe droite `'`.
- **Espace fine insécable** (U+202F) avant `? ! ;`, **espace insécable** (U+00A0) avant `:` et `%`, et à l'intérieur des guillemets `« »`. Une ligne ne commence jamais par l'un de ces signes.
- **Points de suspension** en un seul caractère `…`.
- `src/content/typography.test.js` vérifie ces règles sur chaque texte de `src/content/` et de `data/projects.js`. Dans les tests, `asRead()` (`src/test/text.js`) donne un texte tel que Testing Library le lit sur la page, espaces insécables remplacées.
- **Écriture inclusive sans point médian** : le visiteur est une « âme voyageuse », les gens sont « pressés » ou des « âmes courageuses », et Galimvar complimente une « vraie truffe des bois ». Le ton de Galimvar reste familier et drôle.

## Avatar

**Galimvar Moeris, mage de bataille** : le personnage de jeu de rôle de Rémy, avec **le visage de Rémy** (crâne rasé, lunettes rondes noires, barbe courte). Sûr de lui, un brin orgueilleux, le ton tranchant mais drôle.

- **Style** : cartoon aux traits nets, peu détaillé, humoristique. Tenue de mage (manteau bleu nuit à col haut, liserés dorés, broche turquoise), **sans armure de métal** : son armure est un sort, rendue en code par le halo turquoise.
- **Arme et magie** : une rapière enchantée et la foudre, en **turquoise** (la couleur arcane de la palette).
- **Images** : générées avec Canva à partir de son historique, de ses illustrations et d'une photo de Rémy, détourées en local (rembg), en WebP dans `public/galimvar/`. Un portrait officiel, un recadrage pour le bouton, et sept expressions pour la visite guidée : crâneur, incantation (cri), sceptique, rire, incantation, choqué, clin d'œil (maquette G4).
- **Marques d'animé**, en SVG par-dessus les images : veine de colère, éclats de surprise, goutte de gêne, étincelle. Elles apparaissent avec un petit rebond, immobiles avec le mouvement réduit.
- **Animation** : jamais à l'intérieur de l'image. Le halo pulse, les éclairs et les marques s'animent par-dessus, et une expression remplace l'autre en fondu.

## Profil

Chapitre 2 (#71), maquette validée par Rémy le 3 décembre 2026. Textes dans `src/content/profile.js`, écrits avec Rémy d'après son CV.

- **En haut**, sa photo (`public/profile/remy.webp`), sa présentation en texte un peu plus grand, et le badge **« Ouvert aux opportunités »** : un cadre turquoise avec un point lumineux, la couleur des chapitres parcourus sur la carte. Il dit le contrat (alternance en contrat de professionnalisation, titre RNCP de niveau 6 ou 7), le rythme, la disponibilité et la zone.
- **Le parcours** : une frise verticale, du plus récent au plus ancien. Les dates en or, un rail, l'étape, et une ligne « J'en garde » qui relie chaque étape au métier de développeur. Les deux étapes du développement (Ada Tech School et le BTS) ont un **point plein** : la frise commence et finit par du code, le « je reviens au développement » se voit.
- **L'engagement associatif** en petit, sous la frise.
- **Pas de téléphone ni d'e-mail** sur le site : le contact passe par le formulaire du chapitre 6.
- **En aventure**, seule la mise en scène change : « Les origines », la photo en **médaillon rond cerclé d'or**, la frise sur **parchemin** (comme la page projet) sous le titre « La chronique du voyageur ».
- **Sur téléphone**, une seule colonne, et la date passe au-dessus de chaque étape.

## Compétences

Chapitre 3 (#72), maquette validée par Rémy le 3 décembre 2026. Contenu dans `src/content/skills.js`.

- **Quatre groupes**, repris du CV : Frontend, Backend, Base de données, Outils et méthodes. Chacun a une carte, avec une phrase sur ce que Rémy sait **faire**, puis ses technologies en pastilles. Deux par deux sur ordinateur, une colonne sur téléphone.
- **Pas de jauges** : une technologie utilisée par des projets du site est un **lien** (bordure turquoise, « React 2 projets → ») vers la liste filtrée (`/?tag=react#projets`). Le nombre est **calculé** à partir des projets (`countProjectsByTechnology`), jamais écrit à la main. Les autres compétences (Git et GitHub, API REST, Linear…) sont des pastilles simples, sans lien. Une légende rappelle la règle.
- **Tailwind CSS et DaisyUI** rejoignent le catalogue des technologies (et donc les filtres), utilisés par Vi'Assist. **MySQL** n'apparaît pas : sans jauges, une mention « notions » attirerait l'œil sur ce qui est le moins maîtrisé.
- **En aventure** : « Les pouvoirs », des cartes cerclées d'or scellées d'une rune (décorative), et les liens en or. Le cube-casse-tête se cache dans le tableau de la tour, sur le rebord de la fenêtre.

## FAQ

Chapitre 5 (#73), maquette validée par Rémy le 3 décembre 2026. Questions et réponses de Rémy, dans `src/content/faq.js`.

- **Cinq questions**, celles d'un recruteur : la reconversion, l'alternance, le travail en équipe, le portfolio codé avec un agent IA, l'entreprise recherchée. La question sur l'IA est posée franchement : y répondre inspire plus confiance que l'esquiver, et la réponse rejoint la section « Développement assisté par IA » du README.
- **Accordéon natif** `<details>` / `<summary>` : clavier, annonce aux lecteurs d'écran et recherche du navigateur dans les réponses fermées, sans JavaScript. **Toutes les réponses sont fermées à l'arrivée** : les cinq questions se lisent d'un coup d'œil.
- Une carte par question ; un **+** à droite pivote en **×** à l'ouverture (seule animation, en `transform`, coupée avec `prefers-reduced-motion`). La carte ouverte a un cadre turquoise.
- **En aventure** : « Les questions », au temple de l'oracle. Chaque question est marquée d'une étoile ✦ dorée (décorative), et la carte ouverte prend le cadre et le reflet dorés des Compétences.

## Contact

Chapitre 6 (#74), maquette validée par Rémy le 3 décembre 2026. Textes dans `src/content/contact.js`.

- **Une fin ouverte** : Rémy cherche une guilde (une équipe) pour ses prochaines aventures. Même contenu dans les deux modes, seul le ton change : **vouvoiement en accès direct**, **tutoiement en aventure** (jeu de rôle), jusque dans les étiquettes (« Ta guilde (entreprise, facultatif) ») et les messages d'erreur (« Le parchemin est vide. »). En aventure, une étiquette garde le vrai mot entre parenthèses quand le jeu le cache.
- **Sur ordinateur**, le texte et les liens à gauche (LinkedIn, GitHub, CV en PDF), le formulaire à droite ; **sur téléphone**, une colonne et un bouton pleine largeur. En aventure, le formulaire est un **parchemin**, avec le bouton en or bruni.
- **Champs** : nom, entreprise (facultative), e-mail, message. **Netlify Forms** reçoit les messages : un formulaire caché dans `index.html` le déclare au build, le formulaire React l'envoie avec `fetch`, sans recharger la page. Un **pot de miel** contre le spam, pas de captcha.
- **Validation** par `validateContact` (`noValidate` : pas les bulles du navigateur) : le champ fautif a un cadre rouge et son message en dessous, précédé de ⚠, relié par `aria-describedby`. Le focus va au premier champ fautif.
- **Les états** : pendant l'envoi, le bouton annonce l'envoi et ne réagit plus (`aria-disabled`, pour garder le focus). **Envoyé** : le formulaire laisse place à une confirmation, qui reçoit le focus (pas de bouton « Écrire un autre message »). En aventure, Galimvar lance un sort et **un hibou s'envole** hors du parchemin : une seule image, ailes déployées, animée en `transform` et `opacity` ; il reste posé avec `prefers-reduced-motion`. **Erreur** : un encadré en `role="alert"` renvoie vers LinkedIn, Galimvar en colère en aventure, et **les champs restent remplis**.
- **Le CV en PDF** contient le téléphone et l'e-mail de Rémy : exception assumée par Rémy à la règle « ni téléphone ni e-mail sur le site ».

## Contenus

- Pas de jauges en pourcentage pour les compétences : chaque techno renvoie aux projets où elle a été utilisée.
- Un badge « Ouvert aux opportunités ».
- Une sélection de projets, pas tous : des projets visuels et des projets qui démontrent une démarche (par exemple Adalgo, du pseudo-code aux tests). Pour les projets d'équipe, distinguer ce que Rémy a codé seul de ce qu'il a appris du travail collectif.
