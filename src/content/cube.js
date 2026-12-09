/**
 * The cube's mini-game, "La rune du casse-tête" (#60, maquette L3): nine pieces of a 3 × 3
 * grid, to turn a quarter turn at a time until the rune Raidho (ᚱ, the journey, and R for
 * Rémy) is drawn again.
 *
 * Each piece carries strokes from its centre towards its edges ("spokes"), as drawn when the
 * rune is restored: N, E, S, W go to the middle of an edge, NE, SE, SW, NW to a corner.
 * A piece without spokes is a plain stone: it does not turn.
 */
export const RUNE_PIECES = [
	// Row 1: the top of the stem, the top of the bowl, a stone
	['S', 'E'],
	['W', 'SE'],
	[],
	// Row 2: the middle of the stem, where the bowl comes back and the leg starts
	['N', 'S', 'E'],
	['W', 'E', 'SE'],
	['NW', 'W'],
	// Row 3: the foot of the stem, a stone, the end of the leg
	['N'],
	[],
	['NW'],
]

/** Galimvar's hints come every 10 moves: after 20 moves (2 series), then after 40 (4 series) */
export const MOVES_PER_SERIES = 10

export const CUBE_TEXTS = {
	title: 'La rune du casse-tête',
	instructions:
		'Ah bah, nous voilà bien, tiens… Le cube de voyage est fermé. Il ne s’ouvre que si la rune est reformée. Touche une pièce pour la faire tourner d’un quart de tour.',
	// After 20 moves, then after 40 (see getHint): the gentlest first
	hints: [
		'ᚱ, c’est Raidho, la rune du voyage. Pas étonnant qu’elle soit sur le cube : ton voyage n’est pas encore terminé !',
		'Mets des lunettes, j’ai pas de sort pour te rendre la vue… Tu n’en as pas ? C’est moche, fallait prévoir le coup ! Bon, compare chaque pièce au modèle : celles qui brillent sont bien placées, n’y touche plus.',
	],
	victory: {
		text: 'Aaah ! Tu m’as fait peur ! J’ai cru qu’il était cassé. C’est un artefact magique d’une grande puissance ! Bravo, en tout cas !',
		expression: 'crane',
	},
	help: 'Chaque pièce est un bouton : clic, toucher ou Entrée la tourne. Une pièce bien placée s’illumine.',
}
