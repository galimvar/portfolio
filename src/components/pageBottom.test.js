import { isAtPageBottom } from './pageBottom'

// A page of 3000 px seen through a window of 800 px: the bottom is reached at 2200 px
describe('isAtPageBottom', () => {
	it('is false at the top of the page', () => {
		expect(isAtPageBottom(0, 800, 3000)).toBe(false)
	})

	it('is false in the middle of the page', () => {
		expect(isAtPageBottom(1500, 800, 3000)).toBe(false)
	})

	it('is true at the very bottom', () => {
		expect(isAtPageBottom(2200, 800, 3000)).toBe(true)
	})

	it('is true a few pixels short of the bottom', () => {
		// Browsers round scrolling to fractions of a pixel (zoom, high-density screens):
		// 2199.4 must count as the bottom
		expect(isAtPageBottom(2199.4, 800, 3000)).toBe(true)
	})

	it('is false 50 px before the bottom', () => {
		expect(isAtPageBottom(2150, 800, 3000)).toBe(false)
	})
})
