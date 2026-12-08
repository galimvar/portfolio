import { COOL_DOWN_TIME, HEAT_UP_TIME, nextHeat } from './torchHeat'

describe('nextHeat', () => {
	it('changes nothing when no time went by', () => {
		// Close to, not exactly: 1 + (0.3 - 1) gives 0.30000000000000004 in floating point
		expect(nextHeat(0.3, { target: 1, elapsed: 0 })).toBeCloseTo(0.3, 10)
	})

	it('stays put when the heat is already on its target', () => {
		expect(nextHeat(0.6, { target: 0.6, elapsed: 500 })).toBeCloseTo(0.6)
	})

	it('covers about two thirds of the way up in HEAT_UP_TIME', () => {
		// 1 - 1/e ≈ 0.632
		expect(nextHeat(0, { target: 1, elapsed: HEAT_UP_TIME })).toBeCloseTo(0.632, 3)
	})

	it('covers about two thirds of the way down in COOL_DOWN_TIME', () => {
		// 1/e ≈ 0.368 left
		expect(nextHeat(1, { target: 0, elapsed: COOL_DOWN_TIME })).toBeCloseTo(0.368, 3)
	})

	it('catches fire faster than it calms down', () => {
		const warmed = nextHeat(0, { target: 1, elapsed: 100 })
		const cooled = nextHeat(1, { target: 0, elapsed: 100 })

		// How far each one went in the same time
		expect(warmed - 0).toBeGreaterThan(1 - cooled)
	})

	it('never goes past its target, however long the frame', () => {
		const heat = nextHeat(0, { target: 1, elapsed: 60_000 })

		expect(heat).toBeLessThanOrEqual(1)
		expect(heat).toBeCloseTo(1)
	})

	it('gives the same heat with small frames or one big frame', () => {
		const inTwoFrames = nextHeat(nextHeat(0.2, { target: 1, elapsed: 50 }), {
			target: 1,
			elapsed: 50,
		})
		const inOneFrame = nextHeat(0.2, { target: 1, elapsed: 100 })

		expect(inTwoFrames).toBeCloseTo(inOneFrame, 10)
	})
})
