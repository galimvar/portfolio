import { formatPeriod } from './formatPeriod'

// Red until the TODO(human) of formatPeriod is written
describe('formatPeriod', () => {
	it('shows a period of several years with an en dash', () => {
		expect(formatPeriod(2011, 2018)).toBe('2011 – 2018')
	})

	it('shows a period that goes on until today', () => {
		expect(formatPeriod(2026, null)).toBe('2026 – aujourd’hui')
	})

	it('shows a single year once', () => {
		expect(formatPeriod(2014, 2014)).toBe('2014')
	})
})
