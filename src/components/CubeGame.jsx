import { useState } from 'react'
import { isPieceRight, isRuneRestored, rotatePiece, scramblePieces } from '../adventure/cube'
import { getHint } from '../adventure/hints'
import { CUBE_TEXTS, MOVES_PER_SERIES, RUNE_PIECES } from '../content/cube'
import { GalimvarHint, GameVictory } from './GamePieces'
import styles from './CubeGame.module.css'

// Where each spoke ends, in a piece's 64 × 64 drawing: an edge's middle or a corner
const SPOKE_ENDS = {
	N: [32, 0],
	NE: [64, 0],
	E: [64, 32],
	SE: [64, 64],
	S: [32, 64],
	SW: [0, 64],
	W: [0, 32],
	NW: [0, 0],
}

/** A piece's strokes, as drawn when the rune is restored; offset places it in a bigger drawing */
function Strokes({ spokes, offset = [0, 0] }) {
	const [dx, dy] = offset
	return spokes.map((spoke) => {
		const [x, y] = SPOKE_ENDS[spoke]
		return <line key={spoke} x1={32 + dx} y1={32 + dy} x2={x + dx} y2={y + dy} />
	})
}

/**
 * The cube's mini-game, "La rune du casse-tête" (#60, maquette L3), inside the SecretGame
 * window. The rules live in src/adventure/cube.js; this component draws the pieces, turns
 * them on a click, a touch or Enter, and counts the moves.
 *
 * @param {{ onWin: () => void, random?: () => number }} props - random: for the scramble
 *   (Math.random; a fixed one in tests)
 */
export default function CubeGame({ onWin, random }) {
	const [pieces, setPieces] = useState(() => scramblePieces(RUNE_PIECES, random))
	// The quarter turns shown on screen, never back to 0: from 3 to 4, a piece keeps turning
	// clockwise instead of spinning back three quarters
	const [turns, setTurns] = useState(() => pieces.map((piece) => piece.rotation))
	const [moves, setMoves] = useState(0)

	const hint = getHint(CUBE_TEXTS.hints, Math.floor(moves / MOVES_PER_SERIES))

	function turn(index) {
		setPieces(rotatePiece(pieces, index))
		setTurns(turns.map((count, i) => (i === index ? count + 1 : count)))
		setMoves(moves + 1)
	}

	if (isRuneRestored(pieces)) {
		return (
			<div className={styles.restored}>
				<img
					className={styles.circle}
					src="/secrets/cercle-raidho.webp"
					alt="La rune Raidho brille au cœur d'un cercle magique"
					width="480"
					height="499"
				/>
				<GameVictory
					line={CUBE_TEXTS.victory}
					takeLabel="Emporter le cube"
					onTake={onWin}
				/>
			</div>
		)
	}

	return (
		<div className={styles.game}>
			<p className={styles.instructions}>{CUBE_TEXTS.instructions}</p>

			<div className={styles.board}>
				<ul className={styles.grid} aria-label="Les pièces du cube">
					{pieces.map((piece, index) => {
						const row = Math.floor(index / 3) + 1
						const column = (index % 3) + 1
						// A plain stone does not turn: nothing to do with it
						if (piece.spokes.length === 0) {
							return <li key={index} className={styles.stone} aria-hidden="true" />
						}
						const right = isPieceRight(piece)
						return (
							<li key={index}>
								<button
									type="button"
									className={styles.piece}
									data-right={right || undefined}
									aria-label={`Pièce ligne ${row}, colonne ${column}, ${right ? 'bien placée' : 'à tourner'}`}
									onClick={() => turn(index)}
								>
									<svg
										aria-hidden="true"
										viewBox="0 0 64 64"
										style={{ '--turns': turns[index] }}
									>
										<Strokes spokes={piece.spokes} />
										<circle cx="32" cy="32" r="4" />
									</svg>
								</button>
							</li>
						)
					})}
				</ul>

				<figure className={styles.model}>
					<figcaption>La rune à reformer</figcaption>
					<svg aria-hidden="true" viewBox="0 0 192 192">
						{RUNE_PIECES.map((spokes, index) => (
							<Strokes
								key={index}
								spokes={spokes}
								offset={[(index % 3) * 64, Math.floor(index / 3) * 64]}
							/>
						))}
					</svg>
					<p className={styles.moves}>Coups joués : {moves}</p>
				</figure>
			</div>

			{hint && <GalimvarHint>{hint}</GalimvarHint>}

			<p className={styles.help}>{CUBE_TEXTS.help}</p>
		</div>
	)
}
