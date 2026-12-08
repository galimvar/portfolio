import { RUNE_REACH, runeGlows } from './runeGlow'

const pointer = { x: 500, y: 300 }

describe('runeGlows', () => {
	it('lights a rune fully when the pointer is on it', () => {
		expect(runeGlows([{ x: 500, y: 300 }], pointer)).toEqual([1])
	})

	it('leaves a rune dark when the pointer is at its reach, or further', () => {
		const atReach = { x: 500 + RUNE_REACH, y: 300 }
		const farAway = { x: 500, y: 300 + 3 * RUNE_REACH }

		expect(runeGlows([atReach, farAway], pointer)).toEqual([0, 0])
	})

	it('measures the distance in every direction, not along one axis', () => {
		// 3-4-5: 0.6 × reach to the right, 0.8 × reach down, so exactly at reach
		const diagonal = { x: 500 + 0.6 * RUNE_REACH, y: 300 + 0.8 * RUNE_REACH }

		expect(runeGlows([diagonal], pointer)).toEqual([0])
	})

	it('lights a rune more as the pointer comes closer', () => {
		const [far, near] = runeGlows(
			[
				{ x: 500 + 0.8 * RUNE_REACH, y: 300 },
				{ x: 500 + 0.2 * RUNE_REACH, y: 300 },
			],
			pointer,
		)

		expect(far).toBeGreaterThan(0)
		expect(near).toBeGreaterThan(far)
		expect(near).toBeLessThan(1)
	})

	it('gives one glow per rune, in the same order', () => {
		const runes = [
			{ x: 900, y: 900 },
			{ x: 500, y: 300 },
			{ x: 0, y: 0 },
		]

		expect(runeGlows(runes, pointer)).toEqual([0, 1, 0])
	})

	it('can be given another reach', () => {
		expect(runeGlows([{ x: 600, y: 300 }], pointer, 200)).toEqual([0.5])
	})
})
