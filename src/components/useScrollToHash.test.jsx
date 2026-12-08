import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

// A link to a section (/#projets) must do what a real anchor does: scroll AND move the
// keyboard's starting point there (#104). Otherwise the next Tab goes back to the header.
describe('useScrollToHash', () => {
	beforeEach(() => {
		localStorage.clear()
		localStorage.setItem('mode', 'direct')
	})

	it('gives the focus to the section a link leads to', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const nav = screen.getByRole('navigation', { name: 'Navigation principale' })

		await user.click(within(nav).getByRole('link', { name: 'Projets' }))

		expect(screen.getByRole('region', { name: 'Projets' })).toHaveFocus()
	})

	it('scrolls there itself: the focus does not scroll a second time', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const projects = screen.getByRole('region', { name: 'Projets' })
		const focus = vi.spyOn(projects, 'focus')
		const nav = screen.getByRole('navigation', { name: 'Navigation principale' })

		await user.click(within(nav).getByRole('link', { name: 'Projets' }))

		expect(focus).toHaveBeenCalledWith({ preventScroll: true })
	})

	it('leaves the focus alone on a page without a section to reach', () => {
		renderApp('/')
		expect(document.body).toHaveFocus()
	})
})
