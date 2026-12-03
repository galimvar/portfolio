import { useEffect, useRef } from 'react'
import { CELEBRATION_LINE, OBJECT_LINES } from '../content/galimvarLines'
import { SECRET_OBJECTS } from '../content/secretObjects'
import styles from './SecretsCelebration.module.css'

/** How long Galimvar comments a found object (ms) */
const FOUND_LINE_DURATION = 7000
const RUNES = ['ᚠ', 'ᚱ', 'ᛟ', 'ᚨ', 'ᛉ', 'ᚷ', 'ᛞ']

/**
 * What Galimvar says about the secret objects (maquettes K2, K4):
 * - one object found: his line and the counter, in a bubble that leaves by itself;
 * - the three found: rune rain, his celebration line, and the "Maître des secrets" badge;
 * - always: the counter next to his portrait, once a first object is found.
 *
 * @param {{
 *   announcement: { kind: 'found', objectId: string } | { kind: 'complete' } | null,
 *   found: string[],
 *   onDismiss: () => void,
 * }} props
 */
export default function SecretsCelebration({ announcement, found, onDismiss }) {
	const isComplete = found.length === SECRET_OBJECTS.length
	const foundLine = announcement?.kind === 'found' ? OBJECT_LINES[announcement.objectId] : null

	// A found object's line leaves by itself
	useEffect(() => {
		if (!foundLine) return
		const timer = setTimeout(onDismiss, FOUND_LINE_DURATION)
		return () => clearTimeout(timer)
	}, [foundLine, onDismiss])

	return (
		<>
			{found.length > 0 && (
				<p className={styles.counter} data-complete={isComplete}>
					{isComplete ? (
						<>
							<span className={styles.star} aria-hidden="true">
								★
							</span>
							Maître des secrets
						</>
					) : (
						`Objets trouvés · ${found.length} / ${SECRET_OBJECTS.length}`
					)}
				</p>
			)}

			{/* A live region that stays in the page, so that each line is announced */}
			<div role="log" aria-label="Objets secrets" className={styles.region}>
				{foundLine && (
					<div className={styles.found} key={announcement.objectId}>
						<img
							src={`/galimvar/expressions/${foundLine.expression}.webp`}
							alt=""
							width="512"
							height="512"
							className={styles.expression}
						/>
						<p className={styles.bubble}>
							<strong className={styles.speaker}>
								Objet secret · {found.length} / {SECRET_OBJECTS.length}
							</strong>
							{foundLine.text}
						</p>
					</div>
				)}
			</div>

			{announcement?.kind === 'complete' && <Celebration onDismiss={onDismiss} />}
		</>
	)
}

/** The three found: a modal moment, closed by "Merci, Galimvar" or Escape */
function Celebration({ onDismiss }) {
	const dialogRef = useRef(null)

	useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog.open) dialog.showModal()
	}, [])

	return (
		<dialog
			ref={dialogRef}
			className={styles.celebration}
			aria-labelledby="celebration-title"
			onClose={onDismiss}
		>
			<div className={styles.runes} aria-hidden="true">
				{Array.from({ length: 14 }, (_, index) => (
					<span key={index} style={{ '--rune': index }}>
						{RUNES[index % RUNES.length]}
					</span>
				))}
			</div>
			<div className={styles.scene}>
				<img
					src={`/galimvar/expressions/${CELEBRATION_LINE.expression}.webp`}
					alt=""
					width="512"
					height="512"
					className={styles.bigExpression}
				/>
				<div className={styles.card}>
					<h2 id="celebration-title" className={styles.speaker}>
						Objets secrets · {SECRET_OBJECTS.length} / {SECRET_OBJECTS.length}
					</h2>
					<p className={styles.line}>{CELEBRATION_LINE.text}</p>
					<div className={styles.trophies}>
						{SECRET_OBJECTS.map((object) => (
							<img
								key={object.id}
								src={`/secrets/${object.image}.webp`}
								alt={object.name}
								width="320"
								height="320"
							/>
						))}
						<button
							type="button"
							className={styles.thanks}
							onClick={() => dialogRef.current.close()}
						>
							Merci, Galimvar
						</button>
					</div>
				</div>
			</div>
		</dialog>
	)
}
