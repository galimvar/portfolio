import { useEffect, useRef } from 'react'
import { LUTE_TEXTS } from '../content/lute'
import { MUSHROOM_TEXTS } from '../content/mushroom'
import { SECRET_OBJECTS } from '../content/secretObjects'
import LuteGame from './LuteGame'
import MushroomGame from './MushroomGame'
import styles from './SecretGame.module.css'

/** Each object's mini-game: its title and its component, which calls onWin when it is won */
const GAMES = {
	luth: { title: LUTE_TEXTS.title, Game: LuteGame },
	champignon: { title: MUSHROOM_TEXTS.title, Game: MushroomGame },
}

/**
 * The window of an object's mini-game (maquettes L1 to L3): a native modal dialog that the
 * visitor can leave at any time (× or Escape), and the object's game inside.
 *
 * The game without its issue done yet (the cube, #60) holds a placeholder with a "Gagner"
 * button, so the whole journey (find, win, celebrate) works.
 *
 * @param {{ objectId: string, onWin: () => void, onGiveUp: () => void }} props
 */
export default function SecretGame({ objectId, onWin, onGiveUp }) {
	const dialogRef = useRef(null)
	const object = SECRET_OBJECTS.find((candidate) => candidate.id === objectId)
	const game = GAMES[objectId]

	useEffect(() => {
		const dialog = dialogRef.current
		// In development React runs the effect twice: the dialog may already be open
		if (!dialog.open) dialog.showModal()
	}, [])

	return (
		// Escape closes the dialog: the browser fires "close", the visitor gives up for now
		<dialog
			ref={dialogRef}
			className={styles.game}
			aria-labelledby="game-title"
			onClose={onGiveUp}
		>
			<header className={styles.header}>
				<div>
					<p className={styles.eyebrow}>Objet secret · {object.name}</p>
					<h2 id="game-title" className={styles.title}>
						{game ? game.title : `Le mini-jeu de ${object.name.toLowerCase()}`}
					</h2>
				</div>
				<button
					type="button"
					className={styles.close}
					aria-label="Abandonner, revenir plus tard"
					onClick={() => dialogRef.current.close()}
				>
					<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
						<path d="M6 6l12 12M18 6 6 18" />
					</svg>
				</button>
			</header>

			{game ? (
				<game.Game onWin={onWin} />
			) : (
				// Placeholder until the mini-game of this object exists (#60)
				<div className={styles.placeholder}>
					<img src={`/secrets/${object.image}.webp`} alt="" width="320" height="320" />
					<p>Le mini-jeu arrive bientôt. En attendant, l'objet est à toi.</p>
					<button type="button" className={styles.win} onClick={onWin}>
						Gagner
					</button>
				</div>
			)}
		</dialog>
	)
}
