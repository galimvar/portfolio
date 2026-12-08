import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { triggerResize } from '../test/resizeObserver'
import { renderApp } from '../test/renderApp'

// The room kept above a section title follows the header's real height (#106):
// a fixed 7rem hid the adventure's chapter titles once the navigation wrapped onto two rows
describe('useHeaderHeight', () => {
	const headerHeight = () => document.documentElement.style.getPropertyValue('--header-height')

	beforeEach(() => {
		localStorage.clear()
		localStorage.setItem('mode', 'direct')
	})

	it('writes the height of the header into --header-height', () => {
		renderApp('/')

		triggerResize(screen.getByRole('banner'), { height: 137 })

		expect(headerHeight()).toBe('137px')
	})

	it('keeps the height of the closed header while the phone menu is open', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const header = screen.getByRole('banner')
		triggerResize(header, { height: 72 })

		await user.click(screen.getByRole('button', { name: 'Menu' }))
		triggerResize(header, { height: 480 })

		expect(headerHeight()).toBe('72px')
	})

	it('hands back to the CSS fallback once the header is gone', () => {
		const { unmount } = renderApp('/')
		triggerResize(screen.getByRole('banner'), { height: 137 })

		unmount()

		expect(headerHeight()).toBe('')
	})
})
