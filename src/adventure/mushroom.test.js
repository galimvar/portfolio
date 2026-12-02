import { initialMushroomState, pickMushroom } from './mushroom'

// Red until the TODO(human) of pickMushroom is written
describe('pickMushroom', () => {
	it('wins with the cep', () => {
		expect(pickMushroom(initialMushroomState, 'brun')).toMatchObject({ won: true, wrong: null })
	})

	it('counts a wrong mushroom, and keeps it for Galimvar to comment on', () => {
		expect(pickMushroom(initialMushroomState, 'rouge')).toEqual({
			tried: ['rouge'],
			failures: 1,
			wrong: 'rouge',
			won: false,
		})
	})

	it('counts the same wrong mushroom twice, but marks it as tried once', () => {
		const game = pickMushroom(pickMushroom(initialMushroomState, 'jaune'), 'jaune')
		expect(game).toMatchObject({ tried: ['jaune'], failures: 2, wrong: 'jaune' })
	})

	it('keeps the failures when the cep is finally picked', () => {
		const game = pickMushroom(pickMushroom(initialMushroomState, 'blanc'), 'brun')
		expect(game).toEqual({ tried: ['blanc'], failures: 1, wrong: null, won: true })
	})

	it('ignores a pick once the game is won', () => {
		const won = pickMushroom(initialMushroomState, 'brun')
		expect(pickMushroom(won, 'rouge')).toBe(won)
	})

	it('does not change the game it is given', () => {
		const game = { tried: ['rouge'], failures: 1, wrong: 'rouge', won: false }
		pickMushroom(game, 'blanc')
		expect(game).toEqual({ tried: ['rouge'], failures: 1, wrong: 'rouge', won: false })
	})
})
