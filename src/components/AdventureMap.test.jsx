import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setNarrowScreen } from '../test/matchMedia'
import { renderApp } from '../test/renderApp'

async function openMap(user) {
	await user.click(screen.getByRole('button', { name: 'Menu de Galimvar' }))
	await user.click(screen.getByRole('button', { name: "Carte de l'aventure" }))
}

describe('AdventureMap', () => {
	beforeEach(() => {
		localStorage.clear()
		// A visitor who chose the adventure: without a choice, the page is in direct access
		localStorage.setItem('mode', 'aventure')
		// The guided tour's offer would cover the page: these tests start after it
		localStorage.setItem('visite-guidee', 'done')
	})

	it("opens from Galimvar's menu, as a dialog", async () => {
		const user = userEvent.setup()
		renderApp('/')

		await openMap(user)

		expect(screen.getByRole('dialog', { name: "Carte de l'aventure" })).toBeInTheDocument()
		expect(
			screen.getByRole('navigation', { name: "Chapitres de l'aventure" }),
		).toBeInTheDocument()
	})

	it('shows the chapters already read, remembered from a previous visit', async () => {
		localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil', 'profil']))
		const user = userEvent.setup()
		renderApp('/')

		await openMap(user)

		expect(screen.getByText('2 chapitres parcourus sur 6')).toBeInTheDocument()
		expect(
			screen.getByRole('link', { name: 'Chapitre 2 · Le village natal · déjà parcouru' }),
		).toBeInTheDocument()
		expect(
			screen.getByRole('link', {
				name: 'Chapitre 4 · Le panneau de la guilde · pas encore visité',
			}),
		).toBeInTheDocument()
	})

	it('leaves the places not discovered yet under the fog', async () => {
		localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil', 'profil']))
		const user = userEvent.setup()
		renderApp('/')

		await openMap(user)
		const regions = [...screen.getByRole('dialog').querySelectorAll('[data-region]')]

		expect(regions.map((region) => region.dataset.region)).toEqual([
			'competences',
			'projets',
			'faq',
			'contact',
		])
		// The fog never hides the links: every place can still be chosen
		expect(
			screen.getByRole('link', { name: /Chapitre 6 · La porte du village/ }),
		).toBeInTheDocument()
	})

	it("hides the mushroom under the fog, until the tower's region is discovered", async () => {
		const mushroom = { name: 'Un champignon, au pied des sapins' }
		localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil', 'profil']))
		const user = userEvent.setup()
		const { unmount } = renderApp('/')

		await openMap(user)
		expect(screen.queryByRole('button', mushroom)).not.toBeInTheDocument()
		unmount()

		localStorage.setItem(
			'chapitres-parcourus',
			JSON.stringify(['accueil', 'profil', 'competences']),
		)
		renderApp('/')
		await openMap(user)
		expect(screen.getByRole('button', mushroom)).toBeInTheDocument()
	})

	it("starts again from zero with « Recommencer l'aventure »", async () => {
		localStorage.setItem('chapitres-parcourus', JSON.stringify(['accueil', 'profil']))
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Menu de Galimvar' }))
		await user.click(screen.getByRole('button', { name: "Recommencer l'aventure" }))
		await openMap(user)

		expect(screen.getByText('0 chapitre parcouru sur 6')).toBeInTheDocument()
		expect(localStorage.getItem('chapitres-parcourus')).toBe('[]')
	})

	it('closes on Escape and gives the focus back to Galimvar', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await openMap(user)
		await user.keyboard('{Escape}')

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
		expect(screen.getByRole('button', { name: 'Menu de Galimvar' })).toHaveFocus()
	})

	it('closes with its button', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await openMap(user)
		await user.click(screen.getByRole('button', { name: 'Fermer la carte' }))

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	it('leads to a chapter and closes', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await openMap(user)
		const place = screen.getByRole('link', { name: /Chapitre 4 · Le panneau de la guilde/ })
		expect(place).toHaveAttribute('href', '/#projets')
		await user.click(place)

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})

	describe('on a phone', () => {
		const drawing = () => screen.getByRole('dialog').querySelector('img[src^="/map/"]')
		const places = () => screen.getAllByRole('link', { name: /^Chapitre \d/ })

		// Red until the TODO(human) of useMediaQuery is written
		it('shows the tall map, with every chapter still a link on it', async () => {
			setNarrowScreen(true)
			const user = userEvent.setup()
			renderApp('/')

			await openMap(user)

			expect(drawing()).toHaveAttribute('src', '/map/carte-verticale.webp')
			expect(places()).toHaveLength(6)
		})

		it('changes drawing when the phone is turned, the map open', async () => {
			const user = userEvent.setup()
			renderApp('/')
			await openMap(user)
			expect(drawing()).toHaveAttribute('src', '/map/carte-encre.webp')

			setNarrowScreen(true)

			expect(drawing()).toHaveAttribute('src', '/map/carte-verticale.webp')
			expect(places()).toHaveLength(6)
		})
	})
})
