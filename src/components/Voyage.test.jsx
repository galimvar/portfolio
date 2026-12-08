import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { triggerIntersection } from '../test/intersectionObserver'
import { setReducedMotion } from '../test/pointer'
import { renderApp } from '../test/renderApp'

/** The visitor is reading the inn, then clicks "Les origines" in the navigation */
async function goFromInnToVillage(user) {
	triggerIntersection([{ id: 'accueil', isIntersecting: true }])
	await user.click(screen.getByRole('link', { name: 'Les origines' }))
}

// Red until the TODO(human) of shouldTravel is written
describe('Voyage', () => {
	beforeEach(() => {
		localStorage.clear()
		// A visitor who chose the adventure: without a choice, the page is in direct access
		localStorage.setItem('mode', 'aventure')
		// The guided tour's offer would cover the page: these tests start after it
		localStorage.setItem('visite-guidee', 'done')
	})
	afterEach(() => setReducedMotion(false))

	it('plays on a first trip to a chapter, in adventure mode', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await goFromInnToVillage(user)

		expect(
			await screen.findByRole('dialog', { name: 'Les origines · Le village natal' }),
		).toBeInTheDocument()
	})

	it('ends at once with "Passer le voyage"', async () => {
		const user = userEvent.setup()
		renderApp('/')
		await goFromInnToVillage(user)

		await user.click(screen.getByRole('button', { name: 'Passer le voyage' }))

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	it('ends on Escape too', async () => {
		const user = userEvent.setup()
		renderApp('/')
		await goFromInnToVillage(user)

		await user.keyboard('{Escape}')

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	it('does not play again to a chapter already read', async () => {
		localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil', 'profil']))
		const user = userEvent.setup()
		renderApp('/')

		await goFromInnToVillage(user)

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	it('does not play when the visitor reduces motion', async () => {
		setReducedMotion(true)
		const user = userEvent.setup()
		renderApp('/')

		await goFromInnToVillage(user)

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	it('does not exist in direct access', async () => {
		const user = userEvent.setup()
		renderApp('/')
		await user.click(screen.getByRole('button', { name: 'Accès direct' }))
		triggerIntersection([{ id: 'accueil', isIntersecting: true }])

		await user.click(screen.getByRole('link', { name: 'Profil' }))

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})
})
