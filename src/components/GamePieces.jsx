import styles from './GamePieces.module.css'

/**
 * Galimvar's hint, under a mini-game (maquettes L1 to L3): his portrait and his bubble.
 *
 * @param {{ children: import('react').ReactNode }} props - the hint's text
 */
export function GalimvarHint({ children }) {
	return (
		<div className={styles.hint}>
			<img src="/galimvar/expressions/sceptique.webp" alt="" width="96" height="96" />
			<p className={styles.bubble}>
				<strong className={styles.hintLabel}>Indice de Galimvar</strong>
				{children}
			</p>
		</div>
	)
}

/**
 * A mini-game is won: Galimvar speaks, and the visitor takes the object.
 *
 * @param {{
 *   line: { text: string, expression: string },
 *   takeLabel: string,
 *   onTake: () => void,
 * }} props - line: Galimvar's victory line; takeLabel: the button, e.g. "Emporter le luth"
 */
export function GameVictory({ line, takeLabel, onTake }) {
	return (
		<div className={styles.victory}>
			<img
				src={`/galimvar/expressions/${line.expression}.webp`}
				alt=""
				width="160"
				height="160"
			/>
			<p role="status" className={styles.bubble}>
				{line.text}
			</p>
			<button type="button" className={styles.take} onClick={onTake}>
				{takeLabel}
			</button>
		</div>
	)
}
