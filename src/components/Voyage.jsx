import { useEffect, useRef } from 'react'
import { useMapLayout } from '../adventure/useMapLayout'
import { getRoadDuration } from '../adventure/voyage'
import { CHAPTER_LINES } from '../content/galimvarLines'
import { SECTIONS } from '../content/sections'
import InkMap from './InkMap'
import styles from './Voyage.module.css'

/** Time left on screen once the last road is written, before the map fades away (ms) */
const PAUSE_ON_ARRIVAL = 700

/**
 * The voyage: the ink map fills the screen, the route writes itself up to the chosen chapter,
 * Galimvar announces it, then the map fades away (maquettes I1, I2).
 *
 * @param {{
 *   toId: string,
 *   route: { id: string, backward: boolean }[],
 *   visited: string[],
 *   fromId: string,
 *   onEnd: () => void,
 * }} props
 */
export default function Voyage({ toId, route, visited, fromId, onEnd }) {
	const dialogRef = useRef(null)
	const layout = useMapLayout()
	const index = SECTIONS.findIndex((section) => section.id === toId)
	const destination = SECTIONS[index]
	const roadDuration = getRoadDuration(route.length)
	const totalDuration = route.length * roadDuration + 300 + PAUSE_ON_ARRIVAL

	useEffect(() => {
		const dialog = dialogRef.current
		// In development, React runs this effect twice (mount, cleanup, mount): the dialog may
		// already be open the second time
		if (!dialog.open) dialog.showModal()
		// The voyage ends by itself; Escape and "Passer le voyage" end it earlier
		const timer = setTimeout(() => dialog.close(), totalDuration)
		// The cleanup must NOT close the dialog: close() fires "close", which calls onEnd and
		// removes the voyage — during React's double run, that ended it at once. When the
		// voyage really unmounts, its dialog leaves the page with it.
		return () => clearTimeout(timer)
	}, [totalDuration])

	return (
		<dialog
			ref={dialogRef}
			className={styles.voyage}
			aria-labelledby="voyage-title"
			onClose={onEnd}
			style={{
				'--voyage-duration': `${totalDuration}ms`,
				// The drawing's proportions, to fit the map in the screen (see .stage)
				'--map-ratio': layout.size.width / layout.size.height,
			}}
		>
			<div className={styles.stage}>
				<InkMap
					visited={visited}
					currentId={fromId}
					route={route}
					roadDuration={roadDuration}
					layout={layout}
				/>
			</div>

			<header className={styles.header}>
				<p className={styles.eyebrow}>En route vers le chapitre {index + 1}</p>
				<h2 id="voyage-title" className={styles.title}>
					{destination.scene} · {destination.place}
				</h2>
			</header>

			{/* Ends the voyage at once: the chapter is already on the page behind */}
			<button type="button" className={styles.skip} onClick={() => dialogRef.current.close()}>
				Passer le voyage
			</button>

			{/* The chapter's line (src/content/galimvarLines.js): seen here, or on arrival */}
			<p className={styles.galimvar}>
				<img src="/galimvar/avatar.webp" alt="" width="192" height="192" />
				<span className={styles.bubble}>
					<strong className={styles.speaker}>Galimvar</strong>
					{CHAPTER_LINES[toId].text}
				</span>
			</p>

			<span className={styles.timer} aria-hidden="true" />
		</dialog>
	)
}
