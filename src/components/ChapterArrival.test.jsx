import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CHAPTER_LINES } from '../content/galimvarLines'
import { triggerIntersection } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'

describe('ChapterArrival', () => {
	beforeEach(() => {
		localStorage.clear()
		// A visitor who chose the adventure: without a choice, the page is in direct access
		localStorage.setItem('mode', 'aventure')
		// The visitor already met the inn, and the tour is behind them
		localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil']))
		localStorage.setItem('visite-guidee', 'done')
	})

	afterEach(() => vi.useRealTimers())

	it('says the line of a chapter on the first arrival', () => {
		renderApp('/')

		triggerIntersection([{ id: 'profil', isIntersecting: true }])

		expect(screen.getByRole('log', { name: 'Répliques de Galimvar' })).toHaveTextContent(
			CHAPTER_LINES.profil.text,
		)
	})

	it('says nothing when coming back to a chapter already read', () => {
		renderApp('/')

		triggerIntersection([{ id: 'accueil', isIntersecting: true }])

		expect(screen.getByRole('log', { name: 'Répliques de Galimvar' })).toBeEmptyDOMElement()
	})

	it('closes with its button', async () => {
		const user = userEvent.setup()
		renderApp('/')
		triggerIntersection([{ id: 'profil', isIntersecting: true }])

		await user.click(screen.getByRole('button', { name: 'Fermer la réplique de Galimvar' }))

		expect(screen.getByRole('log', { name: 'Répliques de Galimvar' })).toBeEmptyDOMElement()
	})

	it('leaves by itself after a while', () => {
		vi.useFakeTimers()
		renderApp('/')
		triggerIntersection([{ id: 'profil', isIntersecting: true }])

		act(() => vi.advanceTimersByTime(8000))

		expect(screen.getByRole('log', { name: 'Répliques de Galimvar' })).toBeEmptyDOMElement()
	})

	it('says nothing after a voyage: the voyage already said it', async () => {
		const user = userEvent.setup()
		renderApp('/')
		triggerIntersection([{ id: 'accueil', isIntersecting: true }])

		// The voyage to the village plays, then the village becomes the section being read
		await user.click(screen.getByRole('link', { name: 'Les origines' }))
		await user.click(await screen.findByRole('button', { name: 'Passer le voyage' }))
		triggerIntersection([{ id: 'profil', isIntersecting: true }])

		expect(screen.getByRole('log', { name: 'Répliques de Galimvar' })).toBeEmptyDOMElement()
	})
})
