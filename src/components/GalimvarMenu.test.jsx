import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

// The app opens in adventure mode at the first visit (docs/design.md)
describe('GalimvarMenu', () => {
	// The mode is remembered in localStorage: a test that leaves for direct access
	// would otherwise start the next one in direct access
	beforeEach(() => {
		localStorage.clear()
		// A visitor who chose the adventure: without a choice, the page is in direct access
		localStorage.setItem('mode', 'aventure')
		// The guided tour's offer would cover the page: these tests start after it
		localStorage.setItem('visite-guidee', 'done')
	})

	it('shows Galimvar in adventure mode, menu closed', () => {
		renderApp('/')

		expect(screen.getByRole('button', { name: 'Menu de Galimvar' })).toHaveAttribute(
			'aria-expanded',
			'false',
		)
	})

	it('opens his menu, and leaves for direct access from it', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Menu de Galimvar' }))
		await user.click(screen.getByRole('button', { name: 'Passer en accès direct' }))

		// Direct access: Galimvar steps back, the switch in the header follows
		expect(screen.queryByRole('button', { name: 'Menu de Galimvar' })).not.toBeInTheDocument()
		expect(screen.getByRole('button', { name: 'Accès direct' })).toHaveAttribute(
			'aria-pressed',
			'true',
		)
	})

	it('leads the keyboard from his portrait straight to his menu (#104)', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const portrait = screen.getByRole('button', { name: 'Menu de Galimvar' })

		await user.click(portrait)
		await user.tab()

		expect(screen.getByRole('button', { name: 'Carte de l’aventure' })).toHaveFocus()
	})

	it('closes his menu on Escape and gives the focus back to him', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const portrait = screen.getByRole('button', { name: 'Menu de Galimvar' })

		await user.click(portrait)
		await user.keyboard('{Escape}')

		expect(portrait).toHaveAttribute('aria-expanded', 'false')
		expect(portrait).toHaveFocus()
	})

	it('does not exist in direct access', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Accès direct' }))

		expect(screen.queryByRole('button', { name: 'Menu de Galimvar' })).not.toBeInTheDocument()
	})
})
