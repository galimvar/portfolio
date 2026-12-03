import { FAQ } from '../content/faq'
import { useMode } from '../mode/ModeContext'
import styles from './FaqChapter.module.css'

/**
 * Chapter 5, the questions (#73, docs/design.md "FAQ"): a native accordion.
 * <details> and <summary> open and close by themselves, with the keyboard too, are
 * announced as expanded or collapsed, and the browser's search finds closed answers.
 */
export default function FaqChapter() {
	const { isAdventure } = useMode()

	return (
		<div className={isAdventure ? styles.adventure : styles.direct}>
			{FAQ.map(({ question, answer }) => (
				<details key={question} className={styles.item}>
					<summary className={styles.question}>
						{/* A question asked to the oracle, adventure mode only */}
						{isAdventure && (
							<span className={styles.sigil} aria-hidden="true">
								✦
							</span>
						)}
						{question}
					</summary>
					<p className={styles.answer}>{answer}</p>
				</details>
			))}
		</div>
	)
}
