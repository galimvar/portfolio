import { LAST_STEP, TOUR_INITIAL_STATE, tourReducer } from './tour'

const idle = TOUR_INITIAL_STATE
const offered = { status: 'offered' }
const running = (step) => ({ status: 'running', step })
const done = { status: 'done' }

// Red until the TODO(human) of tourReducer is written
describe('tourReducer', () => {
	describe('offer', () => {
		it('offers the tour to a visitor who never saw it', () => {
			expect(tourReducer(idle, { type: 'offer' })).toEqual(offered)
		})

		it('never offers it again once done', () => {
			expect(tourReducer(done, { type: 'offer' })).toEqual(done)
		})
	})

	describe('accept and decline', () => {
		it('starts at the first step when accepted', () => {
			expect(tourReducer(offered, { type: 'accept' })).toEqual(running(0))
		})

		it('ends when declined', () => {
			expect(tourReducer(offered, { type: 'decline' })).toEqual(done)
		})
	})

	describe('next and previous', () => {
		it('goes to the next step', () => {
			expect(tourReducer(running(0), { type: 'next' })).toEqual(running(1))
		})

		it('ends after the last step', () => {
			expect(tourReducer(running(LAST_STEP), { type: 'next' })).toEqual(done)
		})

		it('goes back to the previous step', () => {
			expect(tourReducer(running(2), { type: 'previous' })).toEqual(running(1))
		})

		it('stays on the first step when going back from it', () => {
			expect(tourReducer(running(0), { type: 'previous' })).toEqual(running(0))
		})
	})

	describe('skip, replay and reset', () => {
		it('ends at once when skipped', () => {
			expect(tourReducer(running(2), { type: 'skip' })).toEqual(done)
		})

		it('starts again from the first step when replayed from the menu', () => {
			expect(tourReducer(done, { type: 'replay' })).toEqual(running(0))
		})

		it('forgets everything with "Recommencer l\'aventure"', () => {
			expect(tourReducer(done, { type: 'reset' })).toEqual(idle)
		})
	})

	describe('actions that make no sense in a state', () => {
		it('ignores next and previous when the tour is not running', () => {
			expect(tourReducer(offered, { type: 'next' })).toEqual(offered)
			expect(tourReducer(done, { type: 'previous' })).toEqual(done)
		})

		it('ignores accept when nothing was offered', () => {
			expect(tourReducer(idle, { type: 'accept' })).toEqual(idle)
		})

		it('ignores an unknown action', () => {
			expect(tourReducer(running(1), { type: 'dance' })).toEqual(running(1))
		})
	})

	it('never modifies the state it receives', () => {
		const state = running(1)
		tourReducer(state, { type: 'next' })
		expect(state).toEqual(running(1))
	})
})
