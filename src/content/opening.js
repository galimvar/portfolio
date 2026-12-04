/**
 * The opening screen (#18, docs/design.md "Écran d'ouverture"): the visitor chooses how to
 * visit. "vous", since nobody has entered the role-playing game yet.
 */
export const OPENING = {
	eyebrow: 'Rémy Lagarre · Développeur web fullstack junior',
	title: 'Comment voulez-vous visiter ?',
	choices: [
		{
			mode: 'direct',
			title: 'Accès direct',
			text: 'Tout le portfolio sur une page, sans détour. Idéal si vous êtes pressé.',
			action: 'Voir le portfolio',
		},
		{
			mode: 'aventure',
			title: 'L’aventure',
			text: 'Suivez Galimvar, le mage arpenteur, de chapitre en chapitre. Trois objets secrets vous attendent.',
			action: 'Commencer l’aventure',
		},
	],
	note: 'Vous pourrez changer à tout moment, avec l’interrupteur en haut de la page.',
}
