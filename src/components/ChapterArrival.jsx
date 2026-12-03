import { useEffect, useState } from 'react'
import { useVoyage } from '../adventure/VoyageContext'
import { CHAPTER_LINES } from '../content/galimvarLines'
import styles from './ChapterArrival.module.css'

/** How long Galimvar's line stays on screen (ms) */
const LINE_DURATION = 7000

/**
 * Galimvar's line on the first arrival in a chapter (maquette J4), when no voyage said it
 * already. It blocks nothing: screen readers announce it, it fades by itself or with ×.
 *
 * @param {{ visited: string[], currentId: string | null, isTourShown: boolean }} props
 */
export default function ChapterArrival({ visited, currentId, isTourShown }) {
	const { lastDestination } = useVoyage()
	// The chapters already known: only a chapter added to `visited` is a first arrival
	const [known, setKnown] = useState(visited)
	const [chapterId, setChapterId] = useState(null)

	// A new chapter read (React's pattern for reacting to a changed prop during render):
	// show its line, unless the voyage there just said it, or the tour is talking
	if (visited !== known) {
		const arrivals = visited.filter((id) => !known.includes(id))
		const arrival = arrivals.includes(currentId) ? currentId : arrivals.at(-1)
		setKnown(visited)
		if (arrival && arrival !== lastDestination && !isTourShown) setChapterId(arrival)
	}

	// The line leaves by itself after a while
	useEffect(() => {
		if (!chapterId) return
		const timer = setTimeout(() => setChapterId(null), LINE_DURATION)
		return () => clearTimeout(timer)
	}, [chapterId])

	const line = chapterId ? CHAPTER_LINES[chapterId] : null

	return (
		// A live region that stays in the page, so that each new line inside it is announced.
		// role="log": lines that follow one another, read politely, without moving the focus
		<div role="log" aria-label="Répliques de Galimvar" className={styles.region}>
			{line && (
				<div className={styles.arrival} key={chapterId}>
					<img
						src={`/galimvar/expressions/${line.expression}.webp`}
						alt=""
						width="512"
						height="512"
						className={styles.expression}
					/>
					<p className={styles.bubble}>
						<strong className={styles.speaker}>Galimvar</strong>
						{line.text}
						<button
							type="button"
							className={styles.close}
							aria-label="Fermer la réplique de Galimvar"
							onClick={() => setChapterId(null)}
						>
							<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
								<path d="M6 6l12 12M18 6 6 18" />
							</svg>
						</button>
					</p>
				</div>
			)}
		</div>
	)
}
