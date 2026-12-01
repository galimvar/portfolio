/**
 * Projects shown in the portfolio, in display order.
 * Selection and texts validated by Rémy. Fields set to null are written later
 * (they are only needed by the project page, v0.4).
 *
 * Shape of a project:
 * - slug: URL id (/projets/:slug)
 * - title
 * - context: { kind: 'school' | 'personal', teamSize: number }
 * - summary: one sentence for the card
 * - technologies: keys of TECHNOLOGIES (src/data/technologies.js)
 * - links: { github: string | null, demo: string | null }
 * - description, role, challenge, learned: project page texts (v0.4)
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
		technologies: ['react', 'javascript', 'node', 'express', 'sql', 'docker'],
		links: { github: 'https://github.com/galimvar/viassist', demo: null },
		description: null,
		role: null,
		challenge: null,
		learned: null,
		screenshots: { desktop: [], mobile: [] },
	},
	{
		slug: 'adaremise',
		title: 'AdaRemise',
		context: { kind: 'school', teamSize: 3 },
		summary:
			'Une application de gestion des stocks pour une recyclerie : une API Express documentée avec Swagger, une base PostgreSQL et une interface React avec des graphiques de suivi.',
		technologies: ['react', 'javascript', 'node', 'express', 'sql', 'docker'],
		links: { github: 'https://github.com/Ekkrog/Adaremise', demo: null },
		description: null,
		role: null,
		challenge: null,
		learned: null,
		screenshots: { desktop: [], mobile: [] },
	},
	{
		slug: 'api-pokemon',
		title: 'API Pokémon',
		context: { kind: 'school', teamSize: 3 },
		summary:
			'Une API REST en Java avec Spring Boot pour consulter des Pokémon, leurs types et leurs attaques.',
		technologies: ['java', 'spring-boot'],
		links: { github: 'https://github.com/galimvar/api-pokemon-springboot', demo: null },
		description: null,
		role: null,
		challenge: null,
		learned: null,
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
		description: null,
		role: null,
		challenge: null,
		learned: null,
		screenshots: { desktop: [], mobile: [] },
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
		description: null,
		role: null,
		challenge: null,
		learned: null,
		screenshots: { desktop: [], mobile: [] },
	},
	{
		slug: 'cluada',
		title: 'Cluada',
		context: { kind: 'school', teamSize: 1 },
		summary:
			"Une enquête en SQL sur les données de badgeage d'une entreprise : croiser les tables, repérer ce qui cloche et rendre un rapport, requêtes à l'appui.",
		technologies: ['sql', 'docker'],
		links: { github: 'https://github.com/galimvar/cluada', demo: null },
		description: null,
		role: null,
		challenge: null,
		learned: null,
		screenshots: { desktop: [], mobile: [] },
	},
	{
		slug: 'adalgo',
		title: 'Adalgo',
		context: { kind: 'school', teamSize: 1 },
		summary:
			"Des exercices d'algorithmique résolus en trois temps : le pseudo-code, puis le code, puis les tests au vert.",
		technologies: ['javascript', 'tests'],
		links: { github: 'https://github.com/adatechschool/adalgo-galimvar', demo: null },
		description: null,
		role: null,
		challenge: null,
		learned: null,
		screenshots: { desktop: [], mobile: [] },
	},
]
