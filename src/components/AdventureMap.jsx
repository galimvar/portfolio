import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { getChapterState } from '../adventure/visitedChapters'
import { useVoyage } from '../adventure/VoyageContext'
import { MAP_PLACES, placeStyle } from '../content/mapPlaces'
import { SECTIONS } from '../content/sections'
import styles from './AdventureMap.module.css'
import InkMap from './InkMap'
import SecretObject from './SecretObject'

const STATE_LABELS = {
	visited: 'déjà parcouru',
	current: 'vous êtes ici',
	ahead: 'pas encore visité',
}

/**
 * The adventure map: the six chapters on an old ink map, the roads already travelled
 * drawn in ink, a turquoise light on each chapter read, a gold glow on the current one
 * (docs/design.md, "Carte et voyage").
 *
 * A native <dialog> opened with showModal(): the browser traps the focus inside,
 * closes it on Escape and hides the page behind from screen readers.
 *
 * @param {{
 *   isOpen: boolean,
 *   onClose: () => void,
 *   currentId: string | null,
 *   visited: string[],
 * }} props
 */
export default function AdventureMap({ isOpen, onClose, currentId, visited }) {
	const dialogRef = useRef(null)
	const { travelTo } = useVoyage()

	// A place closes the map; a first trip there plays the voyage
	function chooseChapter(chapterId) {
		onClose()
		travelTo(chapterId)
	}

	// The dialog lives outside React's state: an effect keeps it in step with isOpen
	useEffect(() => {
		const dialog = dialogRef.current
		if (isOpen && !dialog.open) dialog.showModal()
		if (!isOpen && dialog.open) dialog.close()
	}, [isOpen])

	const chapters = SECTIONS.map((section, index) => ({
		...section,
		number: index + 1,
		state: getChapterState(section.id, visited, currentId),
		...MAP_PLACES[section.id],
	}))

	return (
		// onClose fires for Escape too: React's state follows what the browser did
		<dialog
			ref={dialogRef}
			className={styles.dialog}
			aria-labelledby="map-title"
			onClose={onClose}
		>
			{/* Rendered only while open: the ink is drawn again at each opening */}
			{isOpen && (
				<>
					<header className={styles.header}>
						<div>
							<p className={styles.progress}>
								{visited.length} chapitre{visited.length > 1 ? 's' : ''} parcouru
								{visited.length > 1 ? 's' : ''} sur {SECTIONS.length}
							</p>
							<h2 id="map-title" className={styles.title}>
								Carte de l'aventure
							</h2>
						</div>
						<button
							type="button"
							className={styles.close}
							aria-label="Fermer la carte"
							onClick={onClose}
						>
							<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
								<path d="M6 6l12 12M18 6 6 18" />
							</svg>
						</button>
					</header>

					<nav aria-label="Chapitres de l'aventure" className={styles.nav}>
						<InkMap visited={visited} currentId={currentId}>
							{/* Galimvar waits on the current chapter */}
							{chapters
								.filter((chapter) => chapter.state === 'current')
								.map((chapter) => (
									<span
										key={chapter.id}
										aria-hidden="true"
										className={styles.here}
										style={placeStyle(chapter.point)}
									>
										<img
											src="/galimvar/avatar.webp"
											alt=""
											width="192"
											height="192"
										/>
										Vous êtes ici
									</span>
								))}

							{/* The mushroom grows at the foot of the great forest's firs */}
							<SecretObject id="champignon" />

							{/* Computer: invisible links over each drawing */}
							{chapters.map((chapter) => (
								<Link
									key={chapter.id}
									to={`/#${chapter.id}`}
									className={styles.hotspot}
									aria-label={`Chapitre ${chapter.number} · ${chapter.place} · ${STATE_LABELS[chapter.state]}`}
									aria-current={chapter.state === 'current' ? 'step' : undefined}
									onClick={() => chooseChapter(chapter.id)}
									style={{
										left: `${chapter.hotspot.left}%`,
										top: `${chapter.hotspot.top}%`,
										width: `${chapter.hotspot.width}%`,
										height: `${chapter.hotspot.height}%`,
									}}
								/>
							))}
						</InkMap>

						{/* Phone: the same chapters as a vertical path (the hotspots are hidden) */}
						<ol className={styles.list}>
							{chapters.map((chapter) => (
								<li key={chapter.id}>
									<Link
										to={`/#${chapter.id}`}
										className={styles.step}
										data-state={chapter.state}
										aria-current={
											chapter.state === 'current' ? 'step' : undefined
										}
										onClick={() => chooseChapter(chapter.id)}
									>
										<span className={styles.stepLight} aria-hidden="true" />
										<span className={styles.stepText}>
											<span className={styles.stepChapter}>
												Chapitre {chapter.number} · {chapter.scene}
											</span>
											<span className={styles.stepPlace}>
												{chapter.place}
											</span>
										</span>
										<span className={styles.stepState}>
											{STATE_LABELS[chapter.state]}
										</span>
									</Link>
								</li>
							))}
						</ol>
					</nav>
				</>
			)}
		</dialog>
	)
}
