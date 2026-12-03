/**
 * Chapter 3, the skills (#72): four groups, no gauges (docs/design.md, "Compétences").
 * A skill with a `technology` (a key of TECHNOLOGIES) leads to the projects that use it;
 * the others are real skills no project of the site is tagged with.
 *
 * rune: the seal of the group in adventure mode, decorative only.
 * secret: a secret object hidden in a corner of the card (spot in % of the card).
 */
export const SKILLS_LEGEND = 'Les technologies avec un nombre de projets mènent à ces projets.'

export const SKILL_GROUPS = [
	{
		title: 'Frontend',
		phrase: 'Construire des interfaces claires et accessibles, du HTML sémantique aux composants React.',
		rune: 'ᚲ',
		skills: [
			{ label: 'JavaScript', technology: 'javascript' },
			{ label: 'HTML/CSS', technology: 'html-css' },
			{ label: 'React', technology: 'react' },
			{ label: 'Tailwind CSS', technology: 'tailwind' },
			{ label: 'DaisyUI', technology: 'daisyui' },
		],
	},
	{
		title: 'Backend',
		phrase: 'Concevoir une API REST, ses routes et sa logique côté serveur.',
		rune: 'ᛉ',
		skills: [
			{ label: 'Node.js', technology: 'node' },
			{ label: 'Express', technology: 'express' },
			{ label: 'API REST' },
			{ label: 'Java', technology: 'java' },
			{ label: 'Spring Boot', technology: 'spring-boot' },
		],
	},
	{
		title: 'Base de données',
		phrase: 'Modéliser des données et les interroger en SQL.',
		rune: 'ᛟ',
		skills: [{ label: 'SQL (PostgreSQL)', technology: 'sql' }],
		// The card with the most room: the puzzle cube rests in its bottom right corner
		secret: { id: 'cube', spot: { x: 88, y: 72 } },
	},
	{
		title: 'Outils et méthodes',
		phrase: 'Travailler en équipe : branches, revues de code, tickets et tests.',
		rune: 'ᛗ',
		skills: [
			{ label: 'Git et GitHub' },
			{ label: 'Docker', technology: 'docker' },
			{ label: 'Tests', technology: 'tests' },
			{ label: 'Linear (Kanban)' },
			{ label: 'User stories' },
			{ label: 'Wireframes' },
		],
	},
]
