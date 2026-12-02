import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MUSHROOM_TEXTS } from '../content/mushroom'
import MushroomGame from './MushroomGame'

/** On screen, a line break is only white space */
const flat = (text) => text.replace(/\s+/g, ' ')

const status = () => screen.getByRole('status')
const hint = () => screen.getByText('Indice de Galimvar').parentElement

/** Chooses a mushroom by its name, then picks it */
async function pick(user, name) {
	await user.click(screen.getByRole('radio', { name: new RegExp(`^${name}`) }))
	await user.click(screen.getByRole('button', { name: 'Cueillir' }))
}

const RED = 'Chapeau rouge à points blancs'
const CEP = 'Chapeau brun, pied épais'

// Red until the TODO(human) of pickMushroom is written
describe('MushroomGame', () => {
	it('shows the riddle and the four mushrooms as a group of radio buttons', () => {
		render(<MushroomGame onWin={() => {}} />)

		const group = screen.getByRole('group', { name: MUSHROOM_TEXTS.question })
		expect(group).toBeInTheDocument()
		expect(screen.getAllByRole('radio')).toHaveLength(4)
	})

	it('asks for a mushroom when none is chosen', async () => {
		const user = userEvent.setup()
		render(<MushroomGame onWin={() => {}} />)

		await user.click(screen.getByRole('button', { name: 'Cueillir' }))

		expect(status()).toHaveTextContent("Choisis d'abord un champignon.")
	})

	it('comments on a wrong mushroom, which stays available, marked as tried', async () => {
		const user = userEvent.setup()
		render(<MushroomGame onWin={() => {}} />)

		await pick(user, RED)

		expect(status()).toHaveTextContent(flat(MUSHROOM_TEXTS.comments.rouge))
		const red = screen.getByRole('radio', { name: new RegExp(`^${RED}`) })
		expect(red).toBeEnabled()
		expect(red).toHaveAccessibleName(new RegExp(`^${RED}, ?Déjà essayé$`))
	})

	it('can be played with the keyboard: arrows to choose, Enter to pick', async () => {
		const user = userEvent.setup()
		render(<MushroomGame onWin={() => {}} />)

		await user.click(screen.getByRole('radio', { name: new RegExp(`^${RED}`) }))
		await user.keyboard('{ArrowRight}{Enter}')

		expect(screen.getByText(flat(MUSHROOM_TEXTS.victory.text))).toBeInTheDocument()
	})

	it('gives hints after 2, then 4 failures, even on the same mushroom', async () => {
		const user = userEvent.setup()
		render(<MushroomGame onWin={() => {}} />)

		await pick(user, RED)
		expect(screen.queryByText('Indice de Galimvar')).toBeNull()

		await pick(user, RED)
		expect(hint()).toHaveTextContent(flat(MUSHROOM_TEXTS.hints[0]))

		await pick(user, RED)
		await pick(user, RED)
		expect(hint()).toHaveTextContent(flat(MUSHROOM_TEXTS.hints[1]))
	})

	it('is won with the cep: Galimvar speaks, and the mushroom can be taken', async () => {
		const user = userEvent.setup()
		const onWin = vi.fn()
		render(<MushroomGame onWin={onWin} />)

		await pick(user, CEP)
		await user.click(screen.getByRole('button', { name: 'Emporter le champignon' }))

		expect(onWin).toHaveBeenCalledOnce()
	})
})
