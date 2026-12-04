import {
	LEAF_COOLDOWN,
	LEAF_FALL_DURATION,
	MAX_FALLING_LEAVES,
	SHAKE_THRESHOLD,
	shakeBranch,
} from './leafFall'

const STRONG = 0.9 // the pointer on the branch
const leaf = (bornAt) => ({ id: bornAt, bornAt })

describe('shakeBranch', () => {
	it('makes a leaf fall when the pointer shakes the branch', () => {
		expect(shakeBranch([], { now: 1000, agitation: STRONG })).toEqual([leaf(1000)])
	})

	it('makes nothing fall when the pointer only passes by', () => {
		expect(shakeBranch([], { now: 1000, agitation: SHAKE_THRESHOLD - 0.1 })).toEqual([])
	})

	it('makes a leaf fall right at the threshold', () => {
		expect(shakeBranch([], { now: 1000, agitation: SHAKE_THRESHOLD })).toEqual([leaf(1000)])
	})

	it('waits a moment between two leaves', () => {
		const falling = [leaf(1000)]

		expect(shakeBranch(falling, { now: 1000 + LEAF_COOLDOWN - 1, agitation: STRONG })).toEqual(
			falling,
		)
		expect(shakeBranch(falling, { now: 1000 + LEAF_COOLDOWN, agitation: STRONG })).toEqual([
			leaf(1000),
			leaf(1000 + LEAF_COOLDOWN),
		])
	})

	it('never lets more than a handful of leaves fall at once', () => {
		const falling = Array.from({ length: MAX_FALLING_LEAVES }, (_, index) =>
			leaf(1000 + index * LEAF_COOLDOWN),
		)
		const now = 1000 + MAX_FALLING_LEAVES * LEAF_COOLDOWN

		expect(shakeBranch(falling, { now, agitation: STRONG })).toEqual(falling)
	})

	it('forgets the leaves that reached the ground, even without a shake', () => {
		const falling = [leaf(1000), leaf(3000)]

		expect(shakeBranch(falling, { now: 1000 + LEAF_FALL_DURATION, agitation: 0 })).toEqual([
			leaf(3000),
		])
	})

	it('makes room for a new leaf once one reached the ground', () => {
		const falling = Array.from({ length: MAX_FALLING_LEAVES }, (_, index) =>
			leaf(1000 + index * LEAF_COOLDOWN),
		)
		const now = 1000 + LEAF_FALL_DURATION

		const after = shakeBranch(falling, { now, agitation: STRONG })

		expect(after).toHaveLength(MAX_FALLING_LEAVES)
		expect(after.at(0)).toEqual(falling[1])
		expect(after.at(-1)).toEqual(leaf(now))
	})

	it('gives back the very same list when nothing changed, so React skips the render', () => {
		const falling = [leaf(1000)]

		expect(shakeBranch(falling, { now: 1100, agitation: 0 })).toBe(falling)
	})

	it('never changes the list it was given', () => {
		const falling = [leaf(1000)]

		shakeBranch(falling, { now: 1000 + LEAF_FALL_DURATION + LEAF_COOLDOWN, agitation: STRONG })

		expect(falling).toEqual([leaf(1000)])
	})
})
