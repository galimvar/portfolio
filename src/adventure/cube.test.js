import { RUNE_PIECES } from '../content/cube'
import {
	MIN_WRONG_PIECES,
	isPieceRight,
	isRuneRestored,
	rotatePiece,
	scramblePieces,
	turnSpoke,
} from './cube'

describe('turnSpoke', () => {
	it('moves a spoke a quarter turn clockwise per turn', () => {
		expect(turnSpoke('N', 1)).toBe('E')
		expect(turnSpoke('SE', 1)).toBe('SW')
		expect(turnSpoke('W', 2)).toBe('E')
		expect(turnSpoke('NW', 3)).toBe('SW')
		expect(turnSpoke('S', 0)).toBe('S')
	})
})

// Red until the TODO(human) of rotatePiece, isPieceRight and isRuneRestored are written
describe('rotatePiece', () => {
	const pieces = [
		{ spokes: ['N'], rotation: 0 },
		{ spokes: ['E', 'S'], rotation: 3 },
	]

	it('turns the piece a quarter turn, and after 3 comes 0', () => {
		expect(rotatePiece(pieces, 0)[0]).toEqual({ spokes: ['N'], rotation: 1 })
		expect(rotatePiece(pieces, 1)[1]).toEqual({ spokes: ['E', 'S'], rotation: 0 })
	})

	it('leaves the other pieces as they are', () => {
		expect(rotatePiece(pieces, 0)[1]).toBe(pieces[1])
	})

	it('does not change the pieces it is given', () => {
		rotatePiece(pieces, 0)
		expect(pieces).toEqual([
			{ spokes: ['N'], rotation: 0 },
			{ spokes: ['E', 'S'], rotation: 3 },
		])
	})
})

describe('isPieceRight', () => {
	it('is right when not turned', () => {
		expect(isPieceRight({ spokes: ['S', 'E'], rotation: 0 })).toBe(true)
	})

	it('is wrong when an uneven drawing is turned', () => {
		expect(isPieceRight({ spokes: ['S', 'E'], rotation: 1 })).toBe(false)
		expect(isPieceRight({ spokes: ['NW'], rotation: 2 })).toBe(false)
	})

	it('is right for a straight line turned upside down, but not across', () => {
		expect(isPieceRight({ spokes: ['N', 'S'], rotation: 2 })).toBe(true)
		expect(isPieceRight({ spokes: ['N', 'S'], rotation: 1 })).toBe(false)
	})

	it('is always right for a cross and for a stone', () => {
		expect(isPieceRight({ spokes: ['N', 'E', 'S', 'W'], rotation: 3 })).toBe(true)
		expect(isPieceRight({ spokes: [], rotation: 1 })).toBe(true)
	})
})

describe('isRuneRestored', () => {
	const right = { spokes: ['S', 'E'], rotation: 0 }
	const wrong = { spokes: ['S', 'E'], rotation: 2 }

	it('is restored when every piece is right', () => {
		expect(isRuneRestored([right, right, { spokes: [], rotation: 0 }])).toBe(true)
	})

	it('is not restored while one piece is wrong', () => {
		expect(isRuneRestored([right, wrong, right])).toBe(false)
	})
})

describe('scramblePieces', () => {
	const wrongCount = (pieces) => pieces.filter((piece) => !isPieceRight(piece)).length

	it('never starts with the rune restored, even when chance would', () => {
		// A "random" that always says 0: every piece would start in its place
		const pieces = scramblePieces(RUNE_PIECES, () => 0)
		expect(isRuneRestored(pieces)).toBe(false)
		expect(wrongCount(pieces)).toBeGreaterThanOrEqual(MIN_WRONG_PIECES)
	})

	it('starts with enough wrong pieces, game after game', () => {
		for (let game = 0; game < 50; game++) {
			expect(wrongCount(scramblePieces(RUNE_PIECES))).toBeGreaterThanOrEqual(MIN_WRONG_PIECES)
		}
	})
})
