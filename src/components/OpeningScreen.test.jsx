import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

const opening = () => screen.queryByRole('dialog', { name: 'Comment voulez-vous visiter ?' })
const profileTitle = () =>
	within(document.getElementById('profil')).getByRole('heading', { level: 2 })

describe('OpeningScreen', () => {
	beforeEach(() => {
		localStorage.clear()
		// The guided tour's offer would join the page once the adventure is chosen
		localStorage.setItem('visite-guidee', 'done')
	})

	// Red until the TODO(human) of ModeProvider is written
	it('asks a first visitor how to visit, in front of the page in direct access', () => {
		renderApp('/')

		expect(opening()).toBeInTheDocument()
		expect(
			screen.getByRole('button', { name: 'Voir le portfolio' }),
		).toHaveAccessibleDescription(
			'Tout le portfolio sur une page, sans détour. Idéal si vous êtes pressé.',
		)
		// What search engine robots see: they never click
		expect(profileTitle()).toHaveTextContent('Profil')
	})

	it('leaves nothing in storage while the visitor has not chosen', () => {
		renderApp('/')

		expect(localStorage.getItem('mode')).toBeNull()
	})

	it('starts the adventure, and remembers the choice', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Commencer l’aventure' }))

		expect(opening()).toBeNull()
		expect(profileTitle()).toHaveTextContent('Les origines')
		expect(localStorage.getItem('mode')).toBe('aventure')
	})

	it('chooses the direct access with Escape', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.keyboard('{Escape}')

		expect(opening()).toBeNull()
		expect(profileTitle()).toHaveTextContent('Profil')
		expect(localStorage.getItem('mode')).toBe('direct')
	})

	it('is not shown again to a visitor who has already chosen', () => {
		localStorage.setItem('mode', 'aventure')
		renderApp('/')

		expect(opening()).toBeNull()
		expect(profileTitle()).toHaveTextContent('Les origines')
	})

	it.each(['/#contact', '/projets/adaquiz'])(
		'lets a direct link (%s) open what it points to, in direct access',
		(url) => {
			renderApp(url)

			expect(opening()).toBeNull()
			expect(document.documentElement.dataset.mode).toBe('direct')
			expect(localStorage.getItem('mode')).toBeNull()
		},
	)

	it('counts the switch in the header as a choice, even for the mode already shown', async () => {
		const user = userEvent.setup()
		renderApp('/#contact')

		await user.click(screen.getByRole('button', { name: 'Accès direct' }))

		expect(localStorage.getItem('mode')).toBe('direct')
	})
})
