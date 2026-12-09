import { screen } from '@testing-library/react'
import { renderApp } from '../test/renderApp'

// The real loading on demand, not the components already loaded of the other tests
vi.unmock('./lazyAdventure')

describe('the adventure, loaded on demand', () => {
	beforeEach(() => {
		localStorage.clear()
		localStorage.setItem('visite-guidee', 'done')
	})

	it('shows Galimvar once his part of the code has arrived', async () => {
		localStorage.setItem('mode', 'aventure')
		renderApp('/')

		// Not there at once: the file is still on its way
		expect(screen.queryByRole('button', { name: 'Menu de Galimvar' })).not.toBeInTheDocument()
		expect(await screen.findByRole('button', { name: 'Menu de Galimvar' })).toBeInTheDocument()
	})

	it('shows the page in direct access, without Galimvar', () => {
		localStorage.setItem('mode', 'direct')
		renderApp('/')

		expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
		expect(screen.queryByRole('button', { name: 'Menu de Galimvar' })).not.toBeInTheDocument()
	})
})
