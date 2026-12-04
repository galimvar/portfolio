import { useEffect, useRef } from 'react'
import { OPENING } from '../content/opening'
import { useMode } from '../mode/ModeContext'
import { MODES } from '../mode/modes'
import styles from './OpeningScreen.module.css'

/**
 * The opening screen (#18, docs/design.md "Écran d'ouverture"): a modal dialog in front
 * of the whole page in direct access. Each choice goes through chooseMode, and the
 * screen leaves the page as soon as the visitor has chosen (Layout decides when it shows).
 * Escape chooses the direct access: the quickest way to the content.
 */
export default function OpeningScreen() {
	const { chooseMode } = useMode()
	const dialogRef = useRef(null)

	useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog.open) dialog.showModal()
	}, [])

	function handleCancel(event) {
		// Escape would close the dialog without a choice: it chooses the direct access instead
		event.preventDefault()
		chooseMode(MODES.DIRECT)
	}

	return (
		<dialog
			ref={dialogRef}
			className={styles.opening}
			aria-labelledby="opening-title"
			onCancel={handleCancel}
		>
			<p className={styles.eyebrow}>{OPENING.eyebrow}</p>
			<h2 id="opening-title" className={styles.title}>
				{OPENING.title}
			</h2>
			<div className={styles.choices}>
				{OPENING.choices.map((choice) => {
					const isAdventure = choice.mode === MODES.ADVENTURE
					return (
						<button
							key={choice.mode}
							type="button"
							className={isAdventure ? styles.adventure : styles.direct}
							// Named by its action, described by its text
							aria-labelledby={`opening-${choice.mode}-action`}
							aria-describedby={`opening-${choice.mode}-text`}
							onClick={() => chooseMode(choice.mode)}
						>
							<span className={styles.icon} aria-hidden="true">
								{isAdventure ? (
									<img
										src="/galimvar/avatar.webp"
										alt=""
										width="88"
										height="88"
									/>
								) : (
									'☰'
								)}
							</span>
							<span className={styles.choiceTitle}>{choice.title}</span>
							<span id={`opening-${choice.mode}-text`} className={styles.text}>
								{choice.text}
							</span>
							<span id={`opening-${choice.mode}-action`} className={styles.action}>
								{choice.action}
							</span>
						</button>
					)
				})}
			</div>
			<p className={styles.note}>{OPENING.note}</p>
		</dialog>
	)
}
