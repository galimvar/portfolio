import { getHint } from './hints'

const HINTS = ['first', 'second']

// Red until the TODO(human) of getHint is written
describe('getHint', () => {
	it('gives no hint before 2 failures', () => {
		expect(getHint(HINTS, 0)).toBeNull()
		expect(getHint(HINTS, 1)).toBeNull()
	})

	it('gives the first hint from 2 failures', () => {
		expect(getHint(HINTS, 2)).toBe('first')
		expect(getHint(HINTS, 3)).toBe('first')
	})

	it('gives the second hint from 4 failures, and keeps it', () => {
		expect(getHint(HINTS, 4)).toBe('second')
		expect(getHint(HINTS, 12)).toBe('second')
	})
})
