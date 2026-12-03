import { MELODIES } from '../content/lute'
import { checkMelody, initialLuteState, luteReducer } from './lute'

// Red until the TODO(human) of checkMelody is written
describe('checkMelody', () => {
	it('is incomplete while every note played so far is right', () => {
		expect(checkMelody([1, 3, 2], [])).toBe('incomplete')
		expect(checkMelody([1, 3, 2], [1])).toBe('incomplete')
		expect(checkMelody([1, 3, 2], [1, 3])).toBe('incomplete')
	})

	it('is wrong as soon as one note differs', () => {
		expect(checkMelody([1, 3, 2], [2])).toBe('wrong')
		expect(checkMelody([1, 3, 2], [1, 2])).toBe('wrong')
		expect(checkMelody([1, 3, 2], [1, 3, 4])).toBe('wrong')
	})

	it('is complete when the whole melody is played back', () => {
		expect(checkMelody([1, 3, 2], [1, 3, 2])).toBe('complete')
		expect(checkMelody([4, 4, 1, 2], [4, 4, 1, 2])).toBe('complete')
	})
})

/** Plays a list of strings, from a state where the visitor's turn has come */
const playAll = (state, strings) =>
	strings.reduce((current, string) => luteReducer(current, { type: 'play', string }), state)

const listened = (state) => luteReducer(state, { type: 'listened' })

describe('luteReducer', () => {
	it('starts with Galimvar playing the first melody, then gives the visitor the turn', () => {
		expect(initialLuteState).toMatchObject({ round: 0, phase: 'listening', failures: 0 })
		expect(listened(initialLuteState).phase).toBe('playing')
	})

	it('ignores the strings played while Galimvar plays', () => {
		expect(luteReducer(initialLuteState, { type: 'play', string: 1 })).toBe(initialLuteState)
	})

	it('keeps the right notes until the melody is complete', () => {
		const state = playAll(listened(initialLuteState), MELODIES[0].slice(0, 2))
		expect(state).toMatchObject({ phase: 'playing', played: MELODIES[0].slice(0, 2) })
	})

	it('replays the same melody after a wrong note, and counts the failure', () => {
		const wrongString = MELODIES[0][0] === 1 ? 2 : 1
		const state = playAll(listened(initialLuteState), [wrongString])
		expect(state).toMatchObject({
			round: 0,
			played: [],
			phase: 'listening',
			failures: 1,
			mistake: true,
		})
	})

	it('moves to the next melody when one is played back', () => {
		const state = playAll(listened(initialLuteState), MELODIES[0])
		expect(state).toMatchObject({ round: 1, played: [], phase: 'listening', mistake: false })
	})

	it('is won when the last melody is played back', () => {
		const state = MELODIES.reduce(
			(current, melody) => playAll(listened(current), melody),
			initialLuteState,
		)
		expect(state.phase).toBe('won')
	})
})
