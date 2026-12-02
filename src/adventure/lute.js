import { MELODIES } from '../content/lute'

/**
 * Compares the notes played so far with the melody, as soon as each note is played.
 *
 * @param {number[]} melody - the string numbers Galimvar played, in order
 * @param {number[]} played - the string numbers the visitor has played so far, in order
 * @returns {'incomplete' | 'wrong' | 'complete'} 'wrong' as soon as one note differs,
 *   'complete' when the whole melody has been played back, 'incomplete' otherwise
 */
export function checkMelody(melody, played) {
	const hasWrongNote = played.some((note, i) => note !== melody[i])

	if (hasWrongNote) return 'wrong'

	return played.length === melody.length ? 'complete' : 'incomplete'
}

/**
 * The game's phases: Galimvar plays the melody ('listening'), the visitor plays it back
 * ('playing'), until the third one is played back ('won').
 *
 * - round: the melody being played (an index in MELODIES)
 * - played: the notes the visitor has played back in this round
 * - failures: every wrong note, over the whole game (for the hints)
 * - mistake: true while Galimvar plays the melody again after a wrong note
 */
export const initialLuteState = {
	round: 0,
	played: [],
	phase: 'listening',
	failures: 0,
	mistake: false,
}

/**
 * @param {typeof initialLuteState} state
 * @param {{ type: 'listened' } | { type: 'play', string: number }} action
 */
export function luteReducer(state, action) {
	switch (action.type) {
		case 'listened':
			return state.phase === 'listening' ? { ...state, phase: 'playing' } : state
		case 'play': {
			// Strings played while Galimvar plays, or after the victory, count for nothing
			if (state.phase !== 'playing') return state
			const played = [...state.played, action.string]
			const result = checkMelody(MELODIES[state.round], played)
			if (result === 'incomplete') return { ...state, played }
			if (result === 'wrong') {
				// Listen again to the same melody
				return {
					...state,
					played: [],
					phase: 'listening',
					failures: state.failures + 1,
					mistake: true,
				}
			}
			if (state.round === MELODIES.length - 1) {
				return { ...state, played, phase: 'won', mistake: false }
			}
			return {
				...state,
				round: state.round + 1,
				played: [],
				phase: 'listening',
				mistake: false,
			}
		}
		default:
			return state
	}
}
