/**
 * Chapter 2, the profile (#71): who Rémy is, what he is looking for, and his journey.
 * Texts written and validated by Rémy; the same content in both visit modes, only the
 * staging changes (docs/design.md, "Profil").
 */
export const PROFILE = {
	photo: {
		src: '/profile/remy.webp',
		alt: 'Portrait de Rémy Lagarre dans son atelier, devant un écran de code',
	},
	intro: 'Pendant plus de dix ans, j’ai accompagné des groupes de jeunes pour qu’ils donnent vie à leurs projets, puis j’ai conçu et animé des escape games pour des équipes en entreprise. J’ai toujours aimé construire des choses qui fonctionnent pour les autres. Aujourd’hui, je reviens au développement, ma première formation : réfléchir à un problème concret, imaginer sa solution et la coder.',
	opportunities: {
		title: 'Ouvert aux opportunités',
		// Each line: a highlighted part, then the rest
		lines: [
			{
				strong: 'Alternance en contrat de professionnalisation',
				text: ', pour un titre RNCP de niveau 6 ou 7',
			},
			{ strong: '', text: '4 jours en entreprise, 1 jour en formation (le vendredi)' },
			{
				strong: 'Disponible dès janvier 2027',
				text: ' · Nantes et nord de la Loire-Atlantique, télétravail partiel ou total bienvenu',
			},
		],
	},
	journeyTitle: { direct: 'Parcours', adventure: 'La chronique du voyageur' },
	keptLabel: 'J’en garde',
	/**
	 * From the most recent. end: null while it goes on; the same as start for a single year.
	 * dev: a step of the developer's road (a full dot on the timeline).
	 */
	journey: [
		{
			start: 2026,
			end: null,
			name: 'Ada Tech School, Nantes',
			detail: 'Formation développeur fullstack, en alternance dès 2027',
			kept: 'Des projets en équipe, le Gitflow, les user stories, les revues de code, la collaboration et l’entraide dans le code',
			dev: true,
		},
		{
			start: 2018,
			end: null,
			name: 'Micro-entrepreneur, Aq’Ab’Al Design',
			detail: 'Team building en escape game',
			kept: 'Concevoir une expérience pour un public, la tester, l’ajuster ; comprendre le besoin d’un client',
		},
		{
			start: 2020,
			end: 2022,
			name: 'Responsable du service jeunesse, La Barakatous',
			detail: 'Derval · Refonte du service',
			kept: 'Organiser, prioriser, tenir un budget ; mener une refonte complète du secteur avec une équipe',
		},
		{
			start: 2011,
			end: 2018,
			name: 'Animateur jeunesse, LaMano',
			kept: 'Mener un projet de A à Z, coordonner, communiquer, rebondir',
		},
		{
			start: 2014,
			end: 2014,
			name: 'BPJEPS Loisirs Tous Publics, Les Francas',
			kept: 'Concevoir une démarche pédagogique',
		},
		{
			start: 2007,
			end: 2009,
			name: 'BTS Informatique de gestion',
			detail: 'Option développeur d’applications',
			kept: 'Mes premières bases en développement',
			dev: true,
		},
	],
	engagementTitle: 'Engagement associatif',
	engagements: [
		'Vice-président du CSC LaMano (Nozay), depuis 2022',
		'Formateur BAFA aux Francas, 2015 – 2020',
	],
}
