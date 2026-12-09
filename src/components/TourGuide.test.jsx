import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TOUR_OFFER, TOUR_STEPS } from '../content/galimvarLines'
import { renderApp } from '../test/renderApp'
import { asRead } from '../test/text'

// Red until the TODO(human) of tourReducer is written
describe('TourGuide', () => {
	beforeEach(() => {
		localStorage.clear()
		// A visitor who chose the adventure: without a choice, the page is in direct access
		localStorage.setItem('mode', 'aventure')
	})

	it('offers the tour at the first visit in adventure mode', () => {
		renderApp('/')

		expect(screen.getByText(asRead(TOUR_OFFER.text))).toBeInTheDocument()
		expect(screen.getByRole('button', { name: 'Oui, guide-moi' })).toBeInTheDocument()
	})

	it('goes through the steps, back and forth, until the end', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Oui, guide-moi' }))
		expect(screen.getByText(asRead(TOUR_STEPS[0].text))).toBeInTheDocument()
		expect(screen.getByText(`Galimvar · Étape 1 / ${TOUR_STEPS.length}`)).toBeInTheDocument()

		await user.click(screen.getByRole('button', { name: 'Suivant' }))
		expect(screen.getByText(TOUR_STEPS[1].text)).toBeInTheDocument()

		await user.click(screen.getByRole('button', { name: 'Précédent' }))
		expect(screen.getByText(asRead(TOUR_STEPS[0].text))).toBeInTheDocument()

		for (let step = 0; step < TOUR_STEPS.length - 1; step++) {
			await user.click(screen.getByRole('button', { name: 'Suivant' }))
		}
		await user.click(screen.getByRole('button', { name: 'Terminer' }))
		expect(screen.queryByText(TOUR_STEPS.at(-1).text)).not.toBeInTheDocument()
	})

	it('is not offered again once declined', async () => {
		const user = userEvent.setup()
		const { unmount } = renderApp('/')
		await user.click(screen.getByRole('button', { name: 'Non merci, je me débrouille' }))
		unmount()

		renderApp('/')

		expect(screen.queryByText(TOUR_OFFER.text)).not.toBeInTheDocument()
	})

	it('ends on Escape', async () => {
		const user = userEvent.setup()
		renderApp('/')
		await user.click(screen.getByRole('button', { name: 'Oui, guide-moi' }))

		await user.keyboard('{Escape}')

		expect(screen.queryByText(TOUR_STEPS[0].text)).not.toBeInTheDocument()
	})

	it("can be replayed from Galimvar's menu", async () => {
		localStorage.setItem('visite-guidee', 'done')
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Menu de Galimvar' }))
		await user.click(screen.getByRole('button', { name: 'Revoir la visite guidée' }))

		expect(screen.getByText(asRead(TOUR_STEPS[0].text))).toBeInTheDocument()
	})

	it('does not exist in direct access', () => {
		localStorage.setItem('mode', 'direct')
		renderApp('/')

		expect(screen.queryByText(TOUR_OFFER.text)).not.toBeInTheDocument()
	})
})
