import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CELEBRATION_LINE, OBJECT_LINES } from '../content/galimvarLines'
import { discoverEveryChapter } from '../test/adventure'
import { renderApp } from '../test/renderApp'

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
const CUBE = 'Un cube étrange, couvert de rouages'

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

		expect(screen.getByRole('button', { name: LUTH })).toBeInTheDocument()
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

		await user.click(screen.getByRole('button', { name: LUTH }))
		await user.click(screen.getByRole('button', { name: 'Abandonner, revenir plus tard' }))

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
		expect(screen.getByRole('button', { name: LUTH })).toBeInTheDocument()
	})

	it('wins an object: it leaves the decor, Galimvar comments, the counter moves', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await win(user, LUTH)

		expect(screen.queryByRole('button', { name: LUTH })).not.toBeInTheDocument()
		expect(screen.getByRole('log', { name: 'Objets secrets' })).toHaveTextContent(
			OBJECT_LINES.luth.text,
		)
		expect(screen.getByText('Objets trouvés · 1 / 3')).toBeInTheDocument()
	})

	it('remembers the objects found for the next visit', async () => {
		const user = userEvent.setup()
		const { unmount } = renderApp('/')
		await win(user, LUTH)
		unmount()

		renderApp('/')

		expect(screen.queryByRole('button', { name: LUTH })).not.toBeInTheDocument()
	})

	it('celebrates the third object', async () => {
		localStorage.setItem('objets-trouves', JSON.stringify(['luth', 'champignon']))
		const user = userEvent.setup()
		renderApp('/')

		await win(user, CUBE)

		expect(screen.getByRole('dialog', { name: 'Objets secrets · 3 / 3' })).toHaveTextContent(
			CELEBRATION_LINE.text,
		)
		await user.click(screen.getByRole('button', { name: 'Merci, Galimvar' }))
		expect(screen.getByText('Maître des secrets')).toBeInTheDocument()
	})

	it("puts every object back with « Recommencer l'aventure »", async () => {
		localStorage.setItem('objets-trouves', JSON.stringify(['luth']))
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Menu de Galimvar' }))
		await user.click(screen.getByRole('button', { name: "Recommencer l'aventure" }))

		expect(screen.getByRole('button', { name: LUTH })).toBeInTheDocument()
	})
})
