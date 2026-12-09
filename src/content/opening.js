/**
 * The opening screen (#18, docs/design.md "Écran d'ouverture"): the visitor chooses how to
 * visit. "vous", since nobody has entered the role-playing game yet.
 */
export const OPENING = {
	eyebrow: 'Rémy Lagarre · Développeur web fullstack junior',
	title: 'Comment voulez-vous visiter ?',
	choices: [
		{
			mode: 'direct',
			title: 'Accès direct',
			text: 'Tout le portfolio sur une page, sans détour. Idéal si le temps vous est compté.',
			action: 'Voir le portfolio',
		},
		{
			mode: 'aventure',
			title: 'L’aventure',
			text: 'Suivez Galimvar, le mage de bataille, de chapitre en chapitre. Trois objets secrets vous attendent.',
			action: 'Commencer l’aventure',
		},
	],
	note: 'Vous pourrez changer à tout moment, avec l’interrupteur en haut de la page.',
}

/**
 * The adventure's first scene (docs/design.md "Écran d'ouverture", "L'animation"): Galimvar
 * welcomes the visitor on a parchment, then the rune circle sets it on fire. "tu", since
 * the visitor has just entered the role-playing game.
 */
export const OPENING_INTRO = {
	speaker: 'Galimvar',
	line: 'Bienvenue, âme voyageuse. Je suis Galimvar, grand mage de bataille en Pangée. Je vais te guider à travers l’histoire de Rémy, six chapitres de l’auberge à la porte du village. Prêt ?',
	ignite: 'Que l’aventure commence !',
	skip: 'Passer',
}
