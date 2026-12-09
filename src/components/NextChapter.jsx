import { Link } from 'react-router-dom'
import { useVoyage } from '../adventure/VoyageContext'
import { useMode } from '../mode/ModeContext'
import styles from './NextChapter.module.css'

/**
 * At the end of a chapter, the way to the next one (maquette I3).
 * Same link and same address in both modes; in adventure mode, it can play the voyage.
 *
 * @param {{ next: { id: string, label: string, place: string } }} props
 */
export default function NextChapter({ next }) {
	const { isAdventure } = useMode()
	const { travelTo } = useVoyage()

	return (
		<Link
			to={`/#${next.id}`}
			className={isAdventure ? styles.quest : styles.direct}
			onClick={() => travelTo(next.id)}
			// The tour points at the first one, at the end of the inn
			data-tour="next-chapter"
		>
			{isAdventure ? (
				<>
					<span className={styles.light} aria-hidden="true" />
					<span className={styles.text}>
						<span className={styles.eyebrow}>Chapitre suivant</span>
						<span className={styles.place}>En route vers {lowerFirst(next.place)}</span>
					</span>
				</>
			) : (
				<>Section suivante : {next.label}</>
			)}
			<svg
				aria-hidden="true"
				className={styles.arrow}
				viewBox="0 0 24 24"
				width="20"
				height="20"
			>
				<path d={isAdventure ? 'M5 12h14M13 6l6 6-6 6' : 'M12 5v14M6 13l6 6 6-6'} />
			</svg>
		</Link>
	)
}

/** "Le panneau de la guilde" → "le panneau de la guilde", to fit inside a sentence */
function lowerFirst(text) {
	return text.charAt(0).toLowerCase() + text.slice(1)
}
