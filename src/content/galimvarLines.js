/**
 * What Galimvar says (docs/design.md, "Galimvar" and "Carte et voyage").
 * Texts written by Rémy. Each line has an expression: an image of public/galimvar/expressions/.
 *
 * Expressions: neutre, crane, parle, rire, colere, choque, clin-oeil, sceptique,
 * incantation, gene
 */

/** The offer, at the first visit in adventure mode */
export const TOUR_OFFER = {
	text: "Bienvenue à l'auberge voyageur, moi c'est Galimvar, grand mage de bataille en Pangée. Je te fais visiter ?",
	expression: 'clin-oeil',
}

/**
 * The guided tour of the interface. `target` names the element shown in the spotlight
 * (its data-tour attribute), or null for a step without one.
 */
export const TOUR_STEPS = [
	{
		target: 'mode-switch',
		text: "L'interrupteur : accès direct pour les pressés, aventure pour les courageux. Alors t'es dans quel camp ?",
		expression: 'crane',
	},
	{
		target: 'chapters',
		text: "Les six chapitres de l'aventure, un lieu chacun, une découverte à faire sur Rémy.",
		expression: 'parle',
	},
	{
		target: 'next-chapter',
		text: "« Chapitre suivant » : avancer dans l'ordre, et voyager. Un sort de téléportation en soi.",
		expression: 'incantation',
	},
	{
		target: 'galimvar',
		text: 'Mon menu : la carte, recommencer, ou fuir vers l’accès direct si le périple est trop long.',
		expression: 'sceptique',
	},
	{
		target: null,
		text: 'À toi de jouer ! Et attention sur la route !!',
		expression: 'rire',
	},
]

/** When the visitor declines the offer, or skips the tour on the way */
export const TOUR_DECLINED = {
	text: 'Très bien, débrouille-toi. Mon menu reste là, en bas à droite.',
	expression: 'sceptique',
}

/** One line per chapter: in the voyage bubble, or on arrival when there is no voyage */
export const CHAPTER_LINES = {
	accueil: { text: "L'auberge, là où toute bonne aventure commence.", expression: 'neutre' },
	profil: {
		text: "Le village natal de Rémy, c'est ici que tu découvres d'où il vient",
		expression: 'parle',
	},
	competences: {
		text: 'La tour du mage, mes pouvoirs ne viennent pas de nul part.',
		expression: 'incantation',
	},
	projets: {
		text: "Le panneau de la guilde, ses exploits. C'est ici qu'on entre dans le concret.",
		expression: 'crane',
	},
	faq: {
		text: "T'as des questions ? Parfait, le temple de l'oracle est le bon endroit pour y répondre.",
		expression: 'gene',
	},
	contact: {
		text: 'La porte du village : la suite, avec vous ? Envoie un pigeon !',
		expression: 'clin-oeil',
	},
}
