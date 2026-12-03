/**
 * Projects shown in the portfolio, in display order.
 * Selection and texts validated by Rémy.
 *
 * Shape of a project:
 * - slug: URL id (/projets/:slug)
 * - title
 * - context: { kind: 'school' | 'personal', teamSize: number }
 * - summary: one sentence for the card
 * - technologies: keys of TECHNOLOGIES (src/data/technologies.js)
 * - links: { github: string | null, demo: string | null }
 * - description, role, challenge, learned: project page texts, 2 to 4 sentences each;
 *   role is null for solo projects (docs/design.md, "Page projet")
 * - screenshots: { desktop: Screenshot[], mobile: Screenshot[] } (v0.4), where a Screenshot is
 *   { src, alt, width, height, caption? }: width and height reserve the room before the image loads
 */
export const PROJECTS = [
	{
		slug: 'viassist',
		title: "Vi'Assist",
		context: { kind: 'school', teamSize: 4 },
		summary:
			"Une application web pour les aidants d'un proche en perte d'autonomie : agenda partagé, journal de bord et fiche personne, accessibles aux intervenants à domicile.",
		technologies: [
			'react',
			'tailwind',
			'daisyui',
			'javascript',
			'node',
			'express',
			'sql',
			'docker',
		],
		links: { github: 'https://github.com/galimvar/viassist', demo: null },
		description:
			"Le sujet imposé par l'école était une application de gestion de tâches, type Kanban. Nous avons préféré répondre à un vrai problème : j'ai raconté le quotidien de ma mère, qui s'occupait de mon père atteint d'Alzheimer, et Vi'Assist est né. L'application veut alléger la charge mentale des aidants : on s'y connecte, on partage un agenda et un journal de bord avec les intervenants. La saisie de nouvelles entrées et la fiche personne sont en cours de développement.",
		role: "Chacun de nous suivait une fonctionnalité de bout en bout, de la base de données à l'interface. J'ai pris en charge l'authentification et les menus de l'application. Les tickets vivaient dans un Kanban sur Linear, et personne ne fusionnait ses propres pull requests : chaque PR était relue et fusionnée par un autre membre.",
		challenge:
			"La conception d'abord : écrire toutes les user stories et penser la structure de la base de données. Nous avons accepté de commencer à coder plus tard, pour moins hésiter ensuite. Puis il a fallu admettre que notre V1 était trop ambitieuse, et trancher : la fiche personne, pourtant centrale, a été repoussée à une version suivante.",
		learned:
			"L'authentification m'a fait comprendre à quoi sert un middleware côté back : il s'intercale entre la requête et la route, par exemple pour vérifier qui est connecté. Côté équipe, nous voulions travailler en Agile, mais les cours nous laissaient peu de temps en commun. Si c'était à refaire, j'instaurerais des points réguliers pour partager nos blocages et prendre ensemble les décisions importantes.",
		screenshots: {
			desktop: [
				{
					src: '/projects/viassist-desktop.webp',
					alt: "Le journal de bord de Vi'Assist sur ordinateur : quatre messages du jour, chacun avec sa catégorie, son auteur et un niveau d'importance, dont une note de santé « À surveiller ».",
					width: 1280,
					height: 800,
					caption: 'Le journal de bord, partagé entre la famille et les intervenants.',
				},
			],
			mobile: [
				{
					src: '/projects/viassist-mobile.webp',
					alt: "L'agenda de Vi'Assist sur téléphone, en vue jour : une toilette à 9 h 15 et une séance d'orthophonie à 15 h, avec la barre de navigation en bas de l'écran.",
					width: 750,
					height: 1624,
					caption: "L'agenda du jour, sur téléphone.",
				},
			],
		},
	},
	{
		slug: 'adaremise',
		title: 'AdaRemise',
		context: { kind: 'school', teamSize: 3 },
		summary:
			'Une application de gestion des stocks pour une recyclerie : une API Express documentée avec Swagger, une base PostgreSQL et une interface React avec des graphiques de suivi.',
		technologies: ['react', 'javascript', 'node', 'express', 'sql', 'docker'],
		links: { github: 'https://github.com/Ekkrog/Adaremise', demo: null },
		description:
			"Une recyclerie fictive gérait ses stocks dans des cahiers et des fichiers Excel. AdaRemise lui permet de suivre ses articles, d'enregistrer les ventes avec un panier client, et d'obtenir en un clic les statistiques de l'année à remettre à la mairie, au lieu d'y passer des heures. L'API Express est documentée avec Swagger, les données vivent dans PostgreSQL, et l'interface React affiche des graphiques de suivi.",
		role: "J'ai codé la modification d'un article, la partie vente avec son panier, et la connexion. Le cours imposait une connexion sans mot de passe : l'application retient simplement la personne qui s'est connectée. Notre branche main n'était pas protégée : chacun pouvait y pousser sans relecture. C'est une erreur que je ne referais plus.",
		challenge:
			"Un membre de l'équipe avait du mal à suivre en code. Plutôt que de faire à sa place, je l'ai accompagné : nous avons repris les bases ensemble, puis avancé en pair programming.",
		learned:
			"Les props de React, encore floues pour moi avant ce projet : le panier m'a appris à faire passer les données d'un composant à l'autre. Savoir faire quelque chose ne veut pas dire être à l'aise pour l'expliquer : réexpliquer les bases m'a obligé à les comprendre plus finement, et m'a confirmé que j'aime transmettre.",
		screenshots: {
			desktop: [
				{
					src: '/projects/adaremise-desktop.webp',
					alt: "La page de vente d'AdaRemise : une cliente sélectionnée, les articles en rayon avec leur prix, et un panier de deux articles avec la réduction adhérent de 20 % et le total.",
					width: 1280,
					height: 800,
					caption: 'La vente : le panier, avec la réduction adhérent.',
				},
			],
			mobile: [],
		},
	},
	{
		slug: 'api-pokemon',
		title: 'API Pokémon',
		context: { kind: 'school', teamSize: 3 },
		summary:
			'Une API REST en Java avec Spring Boot pour consulter des Pokémon, leurs types et leurs attaques.',
		technologies: ['java', 'spring-boot'],
		links: { github: 'https://github.com/galimvar/api-pokemon-springboot', demo: null },
		description:
			"Un hackathon de deux séances d'une heure, pour découvrir Spring Boot en créant des routes. L'API permet de lister les Pokémon, de les filtrer par nom et par type, d'afficher le détail de chacun, d'en ajouter et d'en supprimer. Les attaques sont en cours d'ajout. Les données vivent pour l'instant en mémoire, dans un repository Java : le branchement à une base de données était au programme de la semaine suivante.",
		role: "J'ai écrit les routes pour lister les Pokémon et afficher leur détail (GET), en ajouter un (POST) et en supprimer un (DELETE). Dans un format aussi court, nous nous sommes réparti les routes dès le départ pour avancer en parallèle.",
		challenge:
			"Retenir une nouvelle syntaxe en deux heures : les annotations de Spring Boot et le typage de Java. Une fois prises en main, j'ai trouvé les routes plus claires qu'avec Express, car chaque route annonce son rôle par une annotation.",
		learned:
			"Les bases de Spring Boot : déclarer des routes, ranger les données dans un repository, et profiter de la documentation Swagger générée à partir du code. Le reste, une API REST avec ses verbes et ses routes, je le connaissais déjà avec Express : ce projet m'a montré que ces notions se retrouvent d'un langage à l'autre.",
		screenshots: { desktop: [], mobile: [] },
	},
	{
		slug: 'adaquiz',
		title: 'AdaQuiz',
		context: { kind: 'school', teamSize: 2 },
		summary: "Un quiz humoristique sur l'univers d'Harry Potter, conçu d'abord pour mobile.",
		technologies: ['html-css', 'javascript'],
		links: {
			github: 'https://github.com/galimvar/adaquiz',
			demo: 'https://adaquiz-remy.netlify.app/',
		},
		description:
			"L'école imposait un quiz de 7 questions, piochées dans un fichier JSON et affichées entièrement en manipulant le DOM. Nous avons choisi l'univers d'Harry Potter : il est riche, permet des questions pointues et laisse de la place à l'humour. Le quiz est conçu d'abord pour mobile, et s'adapte à toutes les tailles d'écran.",
		role: "J'ai codé l'affichage des questions et la gestion des réponses, du HTML au CSS en passant par le JavaScript. Mon binôme s'est chargé de l'écran d'accueil et de celui des résultats. Nous avons dessiné ensemble les maquettes sur Penpot, puis j'en ai fait la mise en forme finale : couleurs, bannières et détails visuels.",
		challenge:
			"Le responsive : faire tenir les mêmes écrans d'un téléphone à un grand écran a été le plus dur du projet. J'en suis venu à bout à force d'essais, en concevant d'abord pour mobile et en passant aux unités relatives.",
		learned:
			"C'était mon premier projet en JavaScript : créer des éléments dans le DOM, réagir aux clics, charger des données avec fetch. Aujourd'hui, je générerais les quatre boutons de réponse avec une boucle au lieu de répéter le code, et j'afficherais les réponses dans une fenêtre modale, mieux adaptée au mobile. J'ajouterais aussi une base de données pour les questions, des niveaux de difficulté et un tableau des scores.",
		screenshots: {
			desktop: [
				{
					src: '/projects/adaquiz-desktop.webp',
					alt: "Une question d'AdaQuiz sur ordinateur : sous le Choixpeau, la question sur le marchand de baguettes, et quatre réponses dans des boutons aux couleurs des maisons.",
					width: 1280,
					height: 800,
					caption: 'Une question, et ses quatre réponses.',
				},
			],
			mobile: [
				{
					src: '/projects/adaquiz-mobile.webp',
					alt: "La même question d'AdaQuiz sur téléphone : les quatre réponses s'empilent en colonne.",
					width: 750,
					height: 1624,
					caption: 'Sur téléphone, les réponses passent en colonne.',
				},
			],
		},
	},
	{
		slug: 'adataviz',
		title: 'Adataviz',
		context: { kind: 'school', teamSize: 1 },
		summary:
			"Les fêtes et manifestations de Loire-Atlantique, récupérées depuis l'open data du Département et présentées avec recherche.",
		technologies: ['html-css', 'javascript', 'tests'],
		links: {
			github: 'https://github.com/galimvar/adataviz',
			demo: 'https://adataviz-remy.netlify.app/',
		},
		description:
			"La consigne : choisir un jeu de données en open data et l'afficher sous forme de cartes. J'ai pris les fêtes et manifestations de Loire-Atlantique : engagé dans plusieurs associations culturelles, je trouve utile de rassembler les sorties au même endroit. Le visiteur cherche et trie les événements par type ou par nom, ouvre une carte pour en savoir plus, et voit le lieu sur une carte Google Maps.",
		role: null,
		challenge:
			"Les filtres. Au début, je modifiais directement le tableau des données, et des événements disparaissaient en chemin : j'ai appris à travailler sur une copie. Il fallait aussi que la carte Google Maps suive les résultats filtrés.",
		learned:
			"Manipuler des tableaux de données : filtrer, trier, reformater. J'ai écrit ces traitements sous forme de fonctions pures, et je les ai toutes testées avec Vitest. J'ai aussi découvert la quantité de données ouvertes disponibles, et le plaisir d'en faire quelque chose d'utile.",
		screenshots: {
			desktop: [
				{
					src: '/projects/adataviz-desktop.webp',
					alt: "Adataviz sur ordinateur : une recherche « festival » donne six événements en cartes, à côté d'une carte de la Loire-Atlantique.",
					width: 1280,
					height: 800,
					caption: 'La recherche, et la carte des événements.',
				},
			],
			mobile: [
				{
					src: '/projects/adataviz-mobile.webp',
					alt: 'Adataviz sur téléphone : les résultats de la recherche « festival », dont une carte ouverte qui affiche ses dates et ses heures.',
					width: 750,
					height: 1624,
					caption: 'Sur téléphone, une carte ouverte avec ses dates.',
				},
			],
		},
	},
	{
		slug: 'adalgo',
		title: 'Adalgo',
		context: { kind: 'school', teamSize: 1 },
		summary:
			"Des exercices d'algorithmique résolus en trois temps : le pseudo-code, puis le code, puis les tests au vert.",
		technologies: ['javascript', 'tests'],
		links: { github: 'https://github.com/galimvar/adalgo', demo: null },
		description:
			"Des exercices d'algorithmique en sept chapitres, des conditions jusqu'au tri et à la recherche. Chaque exercice suit la même démarche : écrire le pseudo-code, puis le code, puis faire passer les tests au vert. Aller au bout de la réflexion avant de coder m'a souvent aidé, même si, parfois, le code venait plus naturellement que le pseudo-code.",
		role: null,
		challenge:
			"Le chapitre 7, sur le tri et la recherche : il ne suffit plus qu'un algorithme fonctionne, il faut aussi estimer son coût, en O(n) ou en O(n²). C'était le plus délicat, mais rien d'insurmontable : j'aime beaucoup l'algorithmique.",
		learned:
			"C'étaient mes premiers tests, et voir tout passer au vert, c'est un vrai shot de dopamine. Écrire les tests à l'avance demande surtout de la rigueur : faire passer chaque nouveau test sans casser les précédents. C'est une habitude que j'ai gardée : ce portfolio est lui aussi couvert par des tests.",
		screenshots: { desktop: [], mobile: [] },
	},
]
