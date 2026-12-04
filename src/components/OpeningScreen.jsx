import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { OPENING } from '../content/opening'
import { useMode } from '../mode/ModeContext'
import { MODES } from '../mode/modes'
import styles from './OpeningScreen.module.css'

// The adventure's first scene, only downloaded by a visitor who may play it
const loadIntro = () => import('./OpeningIntro')
const OpeningIntro = lazy(loadIntro)

/**
 * The opening screen (#18, docs/design.md "Écran d'ouverture"), in two steps:
 * 1. the choice, a modal dialog in front of the whole page in direct access. Each choice
 *    goes through chooseMode. Escape chooses the direct access: the quickest way in.
 * 2. after the adventure, its first scene (OpeningIntro): Galimvar, then the fire.
 *
 * Layout shows it once, on arrival, and removes it when it calls onDone.
 *
 * @param {{ onDone: (end?: { hasBurnt: boolean }) => void }} props
 */
export default function OpeningScreen({ onDone }) {
	const [step, setStep] = useState('choice')

	useEffect(() => {
		// Fetched while the visitor reads: the scene starts without waiting for the network
		loadIntro()
	}, [])

	if (step === 'intro') {
		return (
			// While the scene loads, the parchment's color hides the page
			<Suspense fallback={<div className={styles.loading} />}>
				<OpeningIntro onDone={onDone} />
			</Suspense>
		)
	}

	return (
		<OpeningChoice
			onChoose={(mode) => {
				if (mode === MODES.ADVENTURE) setStep('intro')
				else onDone()
			}}
		/>
	)
}

/** Step 1: how to visit. onChoose is called once the mode is chosen (and remembered) */
function OpeningChoice({ onChoose }) {
	const { chooseMode } = useMode()
	const dialogRef = useRef(null)

	useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog.open) dialog.showModal()
	}, [])

	function choose(mode) {
		chooseMode(mode)
		onChoose(mode)
	}

	function handleCancel(event) {
		// Escape would close the dialog without a choice: it chooses the direct access instead
		event.preventDefault()
		choose(MODES.DIRECT)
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
							onClick={() => choose(choice.mode)}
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
