import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SECTION_IDS } from '../content/sections'
import { triggerIntersection } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'

/** The chapters in the page, seen or read: those not hidden */
const shownChapters = () =>
	SECTION_IDS.filter((id) => !document.getElementById(id).hasAttribute('hidden'))
const mistyRoad = () => screen.queryByText('La route continue, au-delà de la brume…')

describe('Chapters to discover (#80)', () => {
	beforeEach(() => {
		localStorage.clear()
		// The guided tour's offer would cover the page: these tests start after it
		localStorage.setItem('visite-guidee', 'done')
	})

	describe('in the adventure', () => {
		beforeEach(() => localStorage.setItem('mode', 'aventure'))

		it('opens on the inn alone, the road going on into the mist', () => {
			renderApp('/')

			expect(shownChapters()).toEqual(['accueil'])
			expect(mistyRoad()).toBeInTheDocument()
		})

		it('reveals the next chapter when the visitor goes there', async () => {
			const user = userEvent.setup()
			renderApp('/')

			await user.click(screen.getByRole('link', { name: /En route vers le village natal/ }))

			expect(shownChapters()).toEqual(['accueil', 'profil'])
		})

		it('keeps the chapter once read, when the visitor heads elsewhere', async () => {
			const user = userEvent.setup()
			renderApp('/')

			await user.click(screen.getByRole('link', { name: /En route vers le village natal/ }))
			triggerIntersection([{ id: 'profil', isIntersecting: true }])
			await user.click(screen.getByRole('link', { name: 'Les exploits' }))

			expect(shownChapters()).toEqual(['accueil', 'profil', 'projets'])
		})

		it('keeps the chapters read during a previous visit', () => {
			localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil', 'profil']))
			renderApp('/')

			expect(shownChapters()).toEqual(['accueil', 'profil'])
		})

		it('opens the chapter a direct link points to, the end of the road', () => {
			renderApp('/#contact')

			expect(shownChapters()).toEqual(['accueil', 'contact'])
			// Nothing left beyond the last chapter
			expect(mistyRoad()).toBeNull()
		})

		it('keeps every chapter in the navigation, the unexplored ones described as such', () => {
			renderApp('/')

			expect(screen.getByRole('link', { name: 'Les pouvoirs' })).toHaveAccessibleDescription(
				'inexploré',
			)
			expect(
				screen.getByRole('link', { name: 'La rencontre' }),
			).not.toHaveAccessibleDescription()
		})

		it("closes the page on the inn again with « Recommencer l'aventure »", async () => {
			localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil', 'profil']))
			const user = userEvent.setup()
			renderApp('/')

			await user.click(screen.getByRole('button', { name: 'Menu de Galimvar' }))
			await user.click(screen.getByRole('button', { name: "Recommencer l'aventure" }))

			expect(shownChapters()).toEqual(['accueil'])
		})
	})

	it('shows every chapter in direct access, with no road and nothing unexplored', () => {
		localStorage.setItem('mode', 'direct')
		renderApp('/')

		expect(shownChapters()).toEqual(SECTION_IDS)
		expect(mistyRoad()).toBeNull()
		expect(screen.getByRole('link', { name: 'Compétences' })).not.toHaveAccessibleDescription()
	})

	it('shows every chapter to a visitor who has not chosen yet, like search robots', () => {
		renderApp('/')

		expect(shownChapters()).toEqual(SECTION_IDS)
	})
})
