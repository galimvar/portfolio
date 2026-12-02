import { useEffect, useRef } from 'react'
import { SECRET_OBJECTS } from '../content/secretObjects'
import styles from './SecretGame.module.css'

/**
 * The window of an object's mini-game (maquettes L1 to L3).
 *
 * The three games come with their own issues (#58, #59, #60). Until then, this window holds
 * a placeholder with a "Gagner" button, so the whole journey (find, win, celebrate) works.
 *
 * @param {{ objectId: string, onWin: () => void, onGiveUp: () => void }} props
 */
export default function SecretGame({ objectId, onWin, onGiveUp }) {
	const dialogRef = useRef(null)
	const object = SECRET_OBJECTS.find((candidate) => candidate.id === objectId)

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
						Le mini-jeu de {object.name.toLowerCase()}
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

			{/* Placeholder until the mini-game of this object exists (#58, #59, #60) */}
			<div className={styles.placeholder}>
				<img src={`/secrets/${object.image}.webp`} alt="" width="320" height="320" />
				<p>Le mini-jeu arrive bientôt. En attendant, l'objet est à toi.</p>
				<button type="button" className={styles.win} onClick={onWin}>
					Gagner
				</button>
			</div>
		</dialog>
	)
}
