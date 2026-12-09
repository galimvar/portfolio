import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CUBE_TEXTS } from '../content/cube'
import CubeGame from './CubeGame'
import { asRead } from '../test/text'

// A "random" that always says 0: every piece starts in its place, then the scramble turns
// the first four once, so each of them needs three more quarter turns
const NO_CHANCE = () => 0

const pieces = () => screen.getAllByRole('button', { name: /^Pièce/ })
const piecesToTurn = () => screen.queryAllByRole('button', { name: /à tourner$/ })

/** Turns every wrong piece until the rune is restored (at most 40 moves: never endless) */
async function solve(user) {
	for (let move = 0; move < 40 && piecesToTurn().length > 0; move++) {
		await user.click(piecesToTurn()[0])
	}
}

// Red until the TODO(human) of rotatePiece, isPieceRight and isRuneRestored are written
describe('CubeGame', () => {
	it('shows seven pieces to turn (the two stones do not turn) and the rune to restore', () => {
		render(<CubeGame onWin={() => {}} random={NO_CHANCE} />)

		expect(pieces()).toHaveLength(7)
		expect(piecesToTurn()).toHaveLength(4)
		expect(screen.getByText('La rune à reformer')).toBeInTheDocument()
	})

	it('turns a piece a quarter turn per click, and counts the moves', async () => {
		const user = userEvent.setup()
		render(<CubeGame onWin={() => {}} random={NO_CHANCE} />)
		const piece = screen.getByRole('button', { name: /^Pièce ligne 1, colonne 1/ })

		expect(piece).toHaveAccessibleName('Pièce ligne 1, colonne 1, à tourner')
		await user.click(piece)
		await user.click(piece)
		expect(piece).toHaveAccessibleName('Pièce ligne 1, colonne 1, à tourner')
		await user.click(piece)
		expect(piece).toHaveAccessibleName('Pièce ligne 1, colonne 1, bien placée')
		expect(screen.getByText('Coups joués : 3')).toBeInTheDocument()
	})

	it('turns a piece with Enter too', async () => {
		const user = userEvent.setup()
		render(<CubeGame onWin={() => {}} random={NO_CHANCE} />)

		screen.getByRole('button', { name: /^Pièce ligne 1, colonne 1/ }).focus()
		await user.keyboard('{Enter}')

		expect(screen.getByText('Coups joués : 1')).toBeInTheDocument()
	})

	it('gives hints after 20, then 40 moves', async () => {
		const user = userEvent.setup()
		render(<CubeGame onWin={() => {}} random={NO_CHANCE} />)
		// A piece already in its place, turned four times, is back in its place
		const rightPiece = screen.getAllByRole('button', { name: /bien placée$/ })[0]
		const play = async (count) => {
			for (let move = 0; move < count; move++) await user.click(rightPiece)
		}

		await play(19)
		expect(screen.queryByText('Indice de Galimvar')).toBeNull()
		await play(1)
		expect(screen.getByText(asRead(CUBE_TEXTS.hints[0]))).toBeInTheDocument()
		await play(20)
		expect(screen.getByText(asRead(CUBE_TEXTS.hints[1]))).toBeInTheDocument()
	})

	it('is won when the rune is restored: the circle shines, and the cube can be taken', async () => {
		const user = userEvent.setup()
		const onWin = vi.fn()
		render(<CubeGame onWin={onWin} random={NO_CHANCE} />)

		await solve(user)

		expect(screen.getByRole('img', { name: /La rune Raidho/ })).toBeInTheDocument()
		expect(screen.getByText(asRead(CUBE_TEXTS.victory.text))).toBeInTheDocument()
		await user.click(screen.getByRole('button', { name: 'Emporter le cube' }))
		expect(onWin).toHaveBeenCalledOnce()
	})
})
