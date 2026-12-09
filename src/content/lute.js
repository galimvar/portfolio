/**
 * The lute's mini-game, "La mélodie oubliée" (#58, maquette L1): Galimvar plays a melody on
 * four strings that light up, the visitor plays it back.
 */

/** The four strings, from the lowest: their number (also the key to press), note and pitch */
export const LUTE_STRINGS = [
	{ string: 1, note: 'Mi', frequency: 164.81 },
	{ string: 2, note: 'La', frequency: 220 },
	{ string: 3, note: 'Ré', frequency: 293.66 },
	{ string: 4, note: 'Sol', frequency: 392 },
]

/** The three melodies, longer and longer (3, 4, then 5 notes): string numbers, in order */
export const MELODIES = [
	[1, 2, 3],
	[3, 2, 4, 1],
	[1, 3, 2, 4, 3],
]

export const LUTE_TEXTS = {
	title: 'La mélodie oubliée',
	instructions:
		'Galimvar joue une mélodie sur les cordes du luth. À toi de la rejouer, dans le même ordre. Trois mélodies, de plus en plus longues.',
	// After 2 failures, then after 4 (see getHint): the gentlest first. Each hint receives
	// the melody being played (string numbers, e.g. [3, 2, 4, 1]) and returns its text
	hints: [
		(melody) =>
			`Oh bah ? Tu galères, allez va… \nPremier indice : la mélodie commence par la corde ${melody[0]}.`,
		(melody) =>
			`La fantasy a un incroyable talent ? C’est pas pour demain ! \nSecond indice : ${melody.length} notes, et la mélodie commence par ${melody.slice(0, 2).join(', ')}.`,
	],
	victory: {
		text: 'Wow ! T’as une âme de barde ! Je connais deux-trois tavernes qui seraient ravies de t’embaucher !',
		expression: 'rire',
	},
	help: 'Les cordes s’illuminent dans l’ordre : on joue sans le son. Au clavier, touches 1 à 4. Pas de limite de temps ; une erreur fait réécouter la mélodie.',
}
