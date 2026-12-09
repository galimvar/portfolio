import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CELEBRATION_LINE, OBJECT_LINES } from '../content/galimvarLines'
import { discoverEveryChapter } from '../test/adventure'
import { triggerIntersection } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'
import { asRead } from '../test/text'

// These tests follow the journey (find, win, celebrate), not the games: each game has its
// own tests. Here, every game is replaced by a "Gagner" button
vi.mock('./LuteGame', () => import('../test/fakeGame'))
vi.mock('./MushroomGame', () => import('../test/fakeGame'))
vi.mock('./CubeGame', () => import('../test/fakeGame'))

/** Opens an object's mini-game and wins it */
async function win(user, label) {
	await user.click(screen.getByRole('button', { name: label }))
	await user.click(screen.getByRole('button', { name: 'Gagner' }))
}

const LUTH = 'Un luth, posé contre le mur'
const LUTE_HOTSPOT = { name: LUTH }

/** The visitor reads the inn: its painting is the decor on screen */
function readTheInn() {
	triggerIntersection([{ id: 'accueil', isIntersecting: true }])
}
const CUBE = 'Un cube étrange, couvert de rouages'

/** The visitor reads the skills: the tower's painting is the decor on screen */
function readTheTower() {
	triggerIntersection([{ id: 'competences', isIntersecting: true }])
}

// Red until the TODO(human) of findSecretObject is written
describe('Secret objects', () => {
	beforeEach(() => {
		localStorage.clear()
		// A visitor who chose the adventure: without a choice, the page is in direct access
		localStorage.setItem('mode', 'aventure')
		// Every chapter discovered: the objects hide in the inn and in the tower
		discoverEveryChapter()
		// The guided tour's offer would cover the page: these tests start after it
		localStorage.setItem('visite-guidee', 'done')
	})

	it('hides the lute at the inn and the cube in the tower, in adventure mode', () => {
		renderApp('/')
		readTheInn()
		expect(screen.getByRole('button', { name: LUTH })).toBeInTheDocument()

		readTheTower()
		expect(screen.getByRole('button', { name: CUBE })).toBeInTheDocument()
	})

	it('hides nothing in direct access', () => {
		localStorage.setItem('mode', 'direct')
		renderApp('/')

		expect(screen.queryByRole('button', { name: LUTH })).not.toBeInTheDocument()
	})

	it('opens the mini-game, and can be given up for later', async () => {
		const user = userEvent.setup()
		renderApp('/')
		readTheInn()

		await user.click(screen.getByRole('button', { name: LUTH }))
		await user.click(
			await screen.findByRole('button', { name: 'Abandonner, revenir plus tard' }),
		)

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
		expect(screen.getByRole('button', { name: LUTH })).toBeInTheDocument()
	})

	it('wins an object: it leaves the decor, Galimvar comments, the counter moves', async () => {
		const user = userEvent.setup()
		renderApp('/')
		readTheInn()

		await win(user, LUTH)

		expect(screen.queryByRole('button', { name: LUTH })).not.toBeInTheDocument()
		expect(screen.getByRole('log', { name: 'Objets secrets' })).toHaveTextContent(
			asRead(OBJECT_LINES.luth.text),
		)
		expect(screen.getByText('Objets trouvés · 1 / 3')).toBeInTheDocument()
	})

	it('remembers the objects found for the next visit', async () => {
		const user = userEvent.setup()
		const { unmount } = renderApp('/')
		readTheInn()
		await win(user, LUTH)
		unmount()

		renderApp('/')
		readTheInn()

		expect(screen.queryByRole('button', { name: LUTH })).not.toBeInTheDocument()
	})

	it('celebrates the third object', async () => {
		localStorage.setItem('objets-trouves', JSON.stringify(['luth', 'champignon']))
		const user = userEvent.setup()
		renderApp('/')
		readTheTower()

		await win(user, CUBE)

		expect(screen.getByRole('dialog', { name: 'Objets secrets · 3 / 3' })).toHaveTextContent(
			asRead(CELEBRATION_LINE.text),
		)
		await user.click(screen.getByRole('button', { name: 'Merci, Galimvar' }))
		expect(screen.getByText('Maître des secrets')).toBeInTheDocument()
	})

	it('puts every object back with « Recommencer l’aventure »', async () => {
		localStorage.setItem('objets-trouves', JSON.stringify(['luth']))
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Menu de Galimvar' }))
		await user.click(screen.getByRole('button', { name: 'Recommencer l’aventure' }))
		readTheInn()

		expect(screen.getByRole('button', { name: LUTH })).toBeInTheDocument()
	})

	describe("the lute, in the inn's painting (#92)", () => {
		it('can be found while the inn is the decor on screen, outside the hidden decor', async () => {
			renderApp('/')
			readTheInn()

			const lute = screen.getByRole('button', LUTE_HOTSPOT)
			// The decor is hidden from screen readers: the button must not be inside it
			expect(screen.getByTestId('ambiance')).not.toContainElement(lute)
		})

		it("cannot be found while another chapter's decor is on screen", () => {
			renderApp('/')
			triggerIntersection([{ id: 'profil', isIntersecting: true }])

			expect(screen.queryByRole('button', LUTE_HOTSPOT)).not.toBeInTheDocument()
		})

		it('cannot be found before any chapter is read: the decor is not the inn yet', () => {
			// A long page seen from its top (setup.js): no chapter is active on arrival
			renderApp('/')

			expect(screen.queryByRole('button', LUTE_HOTSPOT)).not.toBeInTheDocument()
		})

		it('is painted in the inn until it is won, then leaves the inn', async () => {
			const user = userEvent.setup()
			renderApp('/')
			readTheInn()
			const stage = screen.getByTestId('ambiance')

			await waitFor(() => expect(stage.querySelector('[data-piece="lute"]')).not.toBeNull())
			await win(user, LUTH)

			expect(stage.querySelector('[data-piece="lute"]')).toBeNull()
		})
	})

	describe("the cube, in the tower's painting (#14)", () => {
		it('can be found while the tower is the decor on screen, outside the hidden decor', () => {
			renderApp('/')
			readTheTower()

			const cube = screen.getByRole('button', { name: CUBE })
			// The decor is hidden from screen readers: the button must not be inside it
			expect(screen.getByTestId('ambiance')).not.toContainElement(cube)
		})

		it("cannot be found while another chapter's decor is on screen", () => {
			renderApp('/')
			readTheInn()

			expect(screen.queryByRole('button', { name: CUBE })).not.toBeInTheDocument()
		})

		it('is painted in the tower until it is won, then leaves the tower', async () => {
			const user = userEvent.setup()
			renderApp('/')
			readTheTower()
			const stage = screen.getByTestId('ambiance')

			await waitFor(() => expect(stage.querySelector('[data-piece="cube"]')).not.toBeNull())
			await win(user, CUBE)

			expect(stage.querySelector('[data-piece="cube"]')).toBeNull()
		})
	})
})
