/**
 * The cube's rules (#60). A piece is { spokes, rotation }:
 * - spokes: its strokes when the rune is restored (see RUNE_PIECES), e.g. ['S', 'E']
 * - rotation: how many quarter turns clockwise it has been turned, from 0 to 3
 */

/** The eight directions of a spoke, clockwise: a quarter turn moves a spoke 2 steps along */
export const SPOKES = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

/**
 * Where a spoke points after some quarter turns clockwise.
 * turnSpoke('N', 1) is 'E', turnSpoke('SE', 1) is 'SW', turnSpoke('W', 2) is 'E'.
 */
export function turnSpoke(spoke, quarterTurns) {
	return SPOKES[(SPOKES.indexOf(spoke) + 2 * quarterTurns) % SPOKES.length]
}

/**
 * Turns one piece a quarter turn clockwise.
 *
 * @param {{ spokes: string[], rotation: number }[]} pieces - the nine pieces
 * @param {number} index - the piece to turn
 * @returns {{ spokes: string[], rotation: number }[]} new pieces: the turned one with its
 *   rotation one more (after 3 comes 0), the others unchanged; `pieces` is not changed
 */
export function rotatePiece(pieces, index) {
	return pieces.map((piece, i) =>
		i === index ? { ...piece, rotation: (piece.rotation + 1) % 4 } : piece,
	)
}

/**
 * Whether a piece draws its part of the rune. Not "rotation is 0": a piece whose drawing
 * looks the same after a turn (a straight line, a cross, a stone) is right in several ways.
 *
 * @param {{ spokes: string[], rotation: number }} piece
 * @returns {boolean} true when its spokes, turned by its rotation, are the same directions as
 *   its spokes (in any order)
 */
export function isPieceRight(piece) {
	return piece.spokes.every((spoke) => piece.spokes.includes(turnSpoke(spoke, piece.rotation)))
}

/**
 * @param {{ spokes: string[], rotation: number }[]} pieces
 * @returns {boolean} true when every piece is right: the rune is restored
 */
export function isRuneRestored(pieces) {
	return pieces.every((piece) => isPieceRight(piece))
}

/** At least this many pieces start wrong: the rune is never restored, nor nearly */
export const MIN_WRONG_PIECES = 4

/**
 * The pieces at the start of a game: each turned at random, then, if too few are wrong, the
 * first right ones that a turn makes wrong are turned once more.
 *
 * @param {string[][]} runePieces - the spokes of each piece (RUNE_PIECES)
 * @param {() => number} random - a number between 0 and 1 (Math.random; a fixed one in tests)
 */
export function scramblePieces(runePieces, random = Math.random) {
	const pieces = runePieces.map((spokes) => ({ spokes, rotation: Math.floor(random() * 4) }))
	let wrong = pieces.filter((piece) => !isPieceRight(piece)).length
	return pieces.map((piece) => {
		const turned = { ...piece, rotation: (piece.rotation + 1) % 4 }
		if (wrong < MIN_WRONG_PIECES && isPieceRight(piece) && !isPieceRight(turned)) {
			wrong++
			return turned
		}
		return piece
	})
}
