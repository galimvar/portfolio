# Changelog

Toutes les évolutions notables de ce projet sont consignées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/)
et le projet respecte le [Versionnage sémantique](https://semver.org/lang/fr/).

## [Unreleased]

### Corrigé

- **Scroll lent** : en faisant défiler la page lentement, avec de petits allers-retours, le décor de l'aventure et le chapitre souligné dans la navigation suivent maintenant la section lue, au lieu de rester bloqués sur la précédente. C'est aussi le cas en remontant depuis le bas de la page.

## [1.0.0] - 2026-12-09

Première version publique du portfolio, en ligne sur remy-lagarre.netlify.app : deux façons de le lire, l'accès direct pour aller à l'essentiel, l'aventure pour le découvrir en jouant.

### Corrigé

- **Page introuvable** : l'onglet du navigateur affiche « Page introuvable · Rémy Lagarre », et plus le titre de l'accueil.
- **Retour d'une page Projet en aventure** : après avoir lu une quête puis être revenu sur le panneau de la guilde, le décor et le chapitre souligné dans la navigation suivent à nouveau la lecture, au lieu de rester figés jusqu'au rechargement de la page.

### Modifié

- **Relecture finale des contenus** : fautes corrigées, résumés de projets alignés sur ce que les projets font vraiment, dates de l'alternance précisées (dès janvier 2027), et des répliques de Galimvar qui s'adressent à toutes et à tous sans perdre leur humour. Les textes suivent maintenant la typographie française : apostrophes typographiques, et espaces insécables qui empêchent un « ? » ou un « : » de se retrouver seul en début de ligne.

## [0.9.0] - 2026-12-09

### Ajouté

- **Partage et référencement** : un lien du portfolio partagé sur LinkedIn, Slack ou une messagerie affiche un aperçu illustré : la taverne de l'aventure pour l'accueil, la capture du projet pour une page Projet, avec son titre et sa phrase de présentation. Chaque page Projet existe désormais en vrai fichier, lisible par les moteurs de recherche sans JavaScript, et le site publie un `sitemap.xml` et un `robots.txt`. Les pages introuvables ne sont plus indexées.

### Corrigé

- **Navigation au clavier** : un lien vers une section (la navigation, « Chapitre suivant », la carte) y emmène aussi le clavier et le lecteur d'écran, et la touche Tab continue depuis la section atteinte, plus depuis l'en-tête. Les actions du menu de Galimvar suivent maintenant son portrait au clavier.
- **Lecteurs d'écran** : le logo s'annonce en commençant par ce qu'il affiche (« R · L, Rémy Lagarre, accueil »), et le « + » des questions de la FAQ n'est plus lu.
- **Liens directs vers une section** : un lien vers `/#contact` ou `/#faq` (partagé sur LinkedIn, par exemple) arrive bien sur la section dans Chrome et Safari, au lieu de s'arrêter un écran trop tôt : la page suit la section pendant que les projets se chargent. En aventure, le titre d'un chapitre atteint par un lien ne passe plus sous l'en-tête quand la navigation tient sur deux lignes.

### Modifié

- **Plus léger en accès direct** : le code de l'aventure (Galimvar, la carte, la visite guidée, le voyage, les mini-jeux) et la page Projet ne sont téléchargés que lorsqu'on en a besoin. Un recruteur en accès direct reçoit 10 Ko de JavaScript et 5 Ko de CSS compressés en moins. En aventure, le tableau du premier décor est demandé dès l'arrivée, sans attendre le code du décor.

## [0.8.0] - 2026-12-08

### Ajouté

- **Le village natal** : en mode aventure, le chapitre « Les origines » se lit dans un village du bocage en fin d'après-midi. Le soleil couchant respire, des nuages dérivent, des oiseaux passent et du pollen flotte au-dessus du pré. Deux branches de chêne pendent des coins de l'écran : elles se balancent au vent, plus fort quand la souris ou le doigt approche, et perdent des feuilles quand on les secoue.
- **La tour du mage** : en mode aventure, le chapitre « Les pouvoirs » se lit dans le cabinet du mage, à l'heure bleue, entre grimoires magiques et clins d'œil de développeur. Les bougies vacillent, le grimoire ouvert luit, le café fume, et sur la fenêtre, un sceau de runes tourne lentement : ses runes s'allument au passage de la souris ou du doigt.
- **La guilde** : en mode aventure, le chapitre « Les exploits » se lit devant le mur des quêtes de la guilde, la nuit, où les projets ont l'air épinglés comme des avis de quête. Deux torches l'encadrent, leurs braises s'envolent, et elles s'embrasent quand la souris ou le doigt approche. Un tableau Kanban et un bug bounty attendent les développeurs attentifs.
- **Le temple de l'oracle** : en mode aventure, le chapitre « Les questions » se lit dans un temple à ciel ouvert, au bord d'une falaise, la nuit. Les étoiles scintillent, une constellation en accolades luit, la brume dérive dans la vallée et l'encens fume. L'oracle répond par une étoile filante : quand une question s'ouvre, et depuis l'endroit même d'un clic ou d'un toucher dans le vide.
- **La porte du village** : en mode aventure, le dernier chapitre se lit juste derrière la porte grande ouverte du village natal, devant un chemin qui s'éloigne dans le bocage. On y arrive de nuit, sous les étoiles, les lanternes allumées ; puis le soleil se lève, et la nuit laisse place à l'aube.

### Modifié

- **L'auberge** : en mode aventure, le premier chapitre se lit dans une vraie auberge, un tableau peint du coin du barde et de la fenêtre ouverte sur la route du village natal. Les bougies et la lanterne vacillent, les étoiles et les fenêtres du village scintillent, de la poussière dorée monte dans la lumière, et la bougie de la table frémit quand la souris approche. L'en-tête laisse deviner le décor à travers un voile flouté, assez sombre pour que les liens restent lisibles quand le contenu défile dessous.
- **Le luth secret** est maintenant dans le tableau, contre le mur du coin du barde. Une fois gagné, il quitte vraiment l'auberge.
- **Le champignon secret** est maintenant dessiné à l'encre sur la carte, comme un détail du cartographe, à l'orée de la forêt, côté village natal. Il apparaît dès que le village est découvert.
- **Le cube secret** est maintenant dans le tableau de la tour, sur le rebord de la fenêtre, et non plus au coin d'une carte. Une fois gagné, il quitte vraiment la tour.

## [0.7.0] - 2026-12-04

### Ajouté

- **Écran d'ouverture** : à la première visite, le choix entre l'accès direct et l'aventure, mémorisé et modifiable à tout moment. Tant qu'il n'est pas fait, la page s'affiche en accès direct ; un lien direct (vers un chapitre ou un projet) ouvre ce qu'il vise, sans écran.
- **Première scène de l'aventure** : après le choix de l'aventure, Galimvar accueille le voyageur sur un parchemin marqué d'un cercle runique. Au signal, le cercle s'embrase et le parchemin brûle jusqu'aux bords pour dévoiler le premier chapitre. « Passer » et Échap sont toujours là ; avec le mouvement réduit, le parchemin s'efface sans feu.
- **Chapitres à découvrir** : en mode aventure, le portfolio se lit comme un livre-jeu. La page s'ouvre sur l'auberge, et chaque chapitre apparaît quand on décide d'y aller, par « Chapitre suivant », la navigation ou la carte : rien n'est verrouillé, tout est seulement inexploré. Sous le dernier chapitre découvert, un sentier en pointillés s'efface vers l'inconnu. Dans la navigation, les chapitres inexplorés sont en retrait. En accès direct, tout est affiché, comme avant.
- **Brouillard sur la carte** : en mode aventure, la carte est couverte de brume, sauf autour des lieux découverts. Quand le voyage mène à un nouveau lieu, sa région se dégage. Le champignon secret reste caché sous la brume tant que sa région est inexplorée.
- **Favicon** : la rune Raidho, le voyage et le R de Rémy, en or sur une pierre d'encre, à la place du logo de Vite. Avec une icône pour l'écran d'accueil des téléphones.

### Modifié

- **Galimvar** se présente désormais comme mage de bataille. Juste après le feu de la première scène, il ne se présente pas une deuxième fois : il s'excuse d'avoir failli brûler les sourcils du voyageur, puis propose la visite.

### Corrigé

- **Galimvar choqué** : le blanc de ses yeux, retiré avec le fond de l'image, laissait voir le décor à travers.

## [0.6.0] - 2026-12-03

### Ajouté

- **Chapitre Profil** : ma photo, ma présentation et un badge « Ouvert aux opportunités » (alternance en contrat de professionnalisation, disponible dès janvier, Nantes et nord Loire-Atlantique), puis mon parcours en frise, avec ce que chaque étape m'apporte comme développeur. En mode aventure, la frise devient « La chronique du voyageur », sur parchemin.
- **Chapitre Compétences** : quatre groupes (Frontend, Backend, Base de données, Outils et méthodes), chacun avec ce que je sais faire. Pas de jauges : chaque technologie utilisée dans mes projets indique leur nombre et mène à la liste filtrée. Tailwind CSS et DaisyUI rejoignent les filtres des projets.
- **Chapitre FAQ** : cinq questions qu'un recruteur peut se poser (ma reconversion, mon alternance, le travail en équipe, ce portfolio codé avec un agent IA, l'entreprise que je cherche), en accordéon utilisable au clavier. En mode aventure, ce sont les questions posées à l'oracle.
- **Chapitre Contact** : un formulaire pour m'écrire (nom, entreprise, e-mail, message), avec des erreurs expliquées sous chaque champ, et mes liens LinkedIn, GitHub et mon CV en PDF. En cas d'échec, le message reste dans les champs. En mode aventure, on m'envoie un hibou, et Galimvar le regarde s'envoler.

## [0.5.0] - 2026-12-03

### Ajouté

- **Galimvar** : en mode aventure, le portrait de Galimvar, le mage arpenteur, flotte en bas à droite, entouré de son armure de mage. Il ouvre un menu en arc de sorts sur ordinateur, et en panneau sur téléphone. Première entrée : passer en accès direct.
- **Carte de l'aventure** : ouverte depuis le menu de Galimvar, une vieille carte à l'encre où les chemins parcourus s'écrivent sous les yeux, avec une lumière turquoise sur chaque chapitre lu et une lueur or sur le chapitre en cours. Les chapitres lus sont mémorisés d'une visite à l'autre.
- **Voyage entre les chapitres** : en mode aventure, aller pour la première fois vers un chapitre (navigation, carte ou bouton « Chapitre suivant ») affiche la carte en plein écran, et le chemin s'écrit à l'encre jusqu'au lieu choisi. « Passer le voyage » est toujours là, et la page est déjà arrivée derrière.
- **Chapitre suivant** : à la fin de chaque chapitre, un lien vers le suivant.
- **Visite guidée** : à la première visite en mode aventure, Galimvar propose de faire visiter le portfolio, en cinq étapes avec un projecteur sur chaque commande. Il dit aussi une réplique à la première arrivée dans chaque chapitre, avec dix expressions.
- **Objets secrets** : un luth, un champignon et un cube-casse-tête se cachent dans l'aventure. Chacun se gagne par un mini-jeu ; les trois trouvés, Galimvar célèbre et décerne l'insigne « Maître des secrets ».
- **Mini-jeu du luth, la mélodie oubliée** : Galimvar joue trois mélodies de plus en plus longues sur quatre cordes qui s'illuminent, et le visiteur les rejoue au clic, au toucher ou au clavier (touches 1 à 4). Une fausse note fait réécouter la mélodie, et Galimvar donne un indice après 2 puis 4 échecs. Le son est facultatif et coupé par défaut.
- **Mini-jeu du champignon, la devinette du cueilleur** : une énigme en vers et quatre champignons illustrés, un seul finit dans le panier de Rémy. Les choix sont des boutons radio, jouables au clavier ; un champignon raté reste au choix, Galimvar le commente, et ses indices arrivent après 2 puis 4 échecs.
- **Mini-jeu du cube, la rune du casse-tête** : sept pièces d'une grille de 3 × 3 à tourner d'un quart de tour (clic, toucher ou Entrée) jusqu'à reformer la rune Raidho, à côté de son modèle. Une pièce bien placée s'illumine, les coups sont comptés, Galimvar donne un indice après 20 puis 40 coups, et la rune restaurée brille au cœur d'un cercle magique.
- **Carte verticale sur téléphone** : sur un petit écran, la carte de l'aventure et le voyage passent sur une carte dessinée en hauteur, qui remplit l'écran. Ses lieux sont cliquables comme sur ordinateur, et remplacent la liste des chapitres.
- **Recommencer l'aventure** : une entrée du menu de Galimvar oublie la progression et ramène à l'auberge.

### Corrigé

- **Dernière section** : en bas de la page, le contact devient la section en cours, même s'il est trop court pour atteindre le milieu de l'écran. Il est souligné dans la navigation et compte comme parcouru sur la carte.

## [0.4.0] - 2026-12-01

### Ajouté

- **Page projet** : chaque projet a sa page, avec ses technologies, ses liens, ses captures et le récit du projet (le projet, mon rôle, la difficulté, ce que j'ai appris), ainsi que des liens vers le projet précédent et le suivant. En mode aventure, la page devient le récit de la quête, sur parchemin.
- **Lien vers la page projet** : chaque carte a un bouton « Voir le projet » (« Lire la quête » en aventure). Le filtre actif suit le visiteur : précédent et suivant ne parcourent que les projets filtrés, et le retour ramène à la liste filtrée.
- **Textes des pages projet** : pour chaque projet, le projet, la difficulté et ce que j'ai appris, plus mon rôle pour les projets d'équipe.
- **Captures des projets** : des captures sur ordinateur et sur téléphone pour Vi'Assist, AdaRemise, AdaQuiz et Adataviz, au format WebP, chacune avec un texte alternatif et une légende.

### Modifié

- **Adalgo** : le lien « Code » mène à une copie publique du dépôt, l'original de l'école étant privé.

### Retiré

- **Cluada** : le projet quitte la sélection, qui passe à six projets.

## [0.3.0] - 2026-11-30

### Ajouté

- **Projets** : sept projets présentés en cartes, avec leur contexte (école ou perso, seul ou en équipe), leurs technologies et les liens vers le code et la démo. En mode aventure, chaque projet devient une quête sur parchemin, avec le même contenu.
- **Filtres de projets** : par catégorie (frontend, backend) ou par technologie, un filtre à la fois. Les catégories sont déduites des technologies, et le filtre est gardé dans l'adresse, pour partager une liste filtrée.
- **Projets sur téléphone** : les cartes défilent au doigt sur une seule rangée et s'arrêtent sur chaque carte. Ce défilement remplace le carrousel prévu dans les maquettes.

## [0.2.0] - 2026-11-30

### Ajouté

- **Mode de visite** : un interrupteur entre le mode aventure, par défaut, et l'accès direct pour les visiteurs pressés. Les noms des sections changent selon le mode, et le choix est mémorisé, même si le stockage du navigateur est indisponible.
- **Ambiances en mode aventure** : un décor animé par chapitre, chargé à la demande. Premiers décors : la nuit étoilée du temple de l'oracle, et la bougie de l'auberge, dont la flamme vacille à l'approche de la souris ou du doigt.
- **Navigation** : un en-tête collant, le lien de la section en cours mis en évidence et annoncé aux lecteurs d'écran, et un menu compact sur mobile, utilisable au clavier.
- **Squelette de l'application** : routes `/`, `/projets/:slug` et page introuvable, six sections, et un lien d'évitement « Aller au contenu ».
- **Identité visuelle** : palette, typographie et espacements en variables CSS, polices auto-hébergées (Cinzel, Alegreya Sans), et animations désactivées avec `prefers-reduced-motion`.
- **Documentation** : `docs/design.md` pour les décisions de design, et `CONTRIBUTING.md` pour le workflow Git et la publication.

## [0.1.1] - 2026-11-27

### Ajouté

- Mise en ligne sur Netlify : production (`main`), recette (`dev`) et aperçu pour chaque pull request.
- `CLAUDE.md` : contexte du projet pour les sessions Claude Code.

### Modifié

- README : lien vers le site en ligne, badge CI relié au dépôt et section « Développement assisté par IA » finalisée.

## [0.1.0] - 2026-11-27

### Ajouté

- Initialisation du projet React + Vite.
- Outillage qualité : oxlint, Prettier, Vitest + Testing Library.
- Hooks Git : husky, lint-staged, commitlint (Conventional Commits).
- CI GitHub Actions : lint, format, tests et build sur chaque PR.
- Configuration de déploiement Netlify (repli SPA).
- Templates d'issue et de pull request, licence MIT.

[Unreleased]: https://github.com/galimvar/portfolio/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/galimvar/portfolio/compare/v0.9.0...v1.0.0
[0.9.0]: https://github.com/galimvar/portfolio/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/galimvar/portfolio/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/galimvar/portfolio/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/galimvar/portfolio/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/galimvar/portfolio/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/galimvar/portfolio/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/galimvar/portfolio/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/galimvar/portfolio/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/galimvar/portfolio/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/galimvar/portfolio/releases/tag/v0.1.0
