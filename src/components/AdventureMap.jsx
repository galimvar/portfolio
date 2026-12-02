import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { getChapterState } from '../adventure/visitedChapters'
import { MAP_PLACES, MAP_SIZE } from '../content/mapPlaces'
import { SECTIONS } from '../content/sections'
import styles from './AdventureMap.module.css'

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
	// A road is inked once the visitor has reached the chapter it leads to
	const roads = chapters.filter((chapter) => chapter.pathFromPrevious)
	const inkedRoads = roads.filter((chapter) => chapter.state !== 'ahead')
	const comingRoads = roads.filter((chapter) => chapter.state === 'ahead')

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
						<div className={styles.map}>
							<img
								src="/map/carte-encre.webp"
								alt=""
								width={MAP_SIZE.width}
								height={MAP_SIZE.height}
								className={styles.image}
							/>
							<svg
								aria-hidden="true"
								className={styles.roads}
								viewBox={`0 0 ${MAP_SIZE.width} ${MAP_SIZE.height}`}
							>
								{/* A quill does not draw clean curves: a light noise makes the line
								    waver like hand-drawn ink */}
								<defs>
									<filter id="hand-drawn">
										<feTurbulence
											type="fractalNoise"
											baseFrequency="0.035"
											numOctaves="2"
											seed="7"
											result="noise"
										/>
										<feDisplacementMap
											in="SourceGraphic"
											in2="noise"
											scale="7"
										/>
									</filter>
								</defs>
								<g filter="url(#hand-drawn)">
									{comingRoads.map((chapter) => (
										<path
											key={chapter.id}
											d={chapter.pathFromPrevious}
											className={styles.coming}
										/>
									))}
									{inkedRoads.map((chapter, index) => (
										<path
											key={chapter.id}
											d={chapter.pathFromPrevious}
											pathLength="1"
											className={styles.ink}
											// One road after the other, like a quill going on
											style={{ '--road': index }}
										/>
									))}
								</g>
							</svg>

							{chapters.map((chapter) => (
								<span
									key={chapter.id}
									aria-hidden="true"
									className={styles.light}
									data-state={chapter.state}
									style={{
										left: `${(chapter.point.x / MAP_SIZE.width) * 100}%`,
										top: `${(chapter.point.y / MAP_SIZE.height) * 100}%`,
									}}
								/>
							))}

							{/* Galimvar waits on the current chapter */}
							{chapters
								.filter((chapter) => chapter.state === 'current')
								.map((chapter) => (
									<span
										key={chapter.id}
										aria-hidden="true"
										className={styles.here}
										style={{
											left: `${(chapter.point.x / MAP_SIZE.width) * 100}%`,
											top: `${(chapter.point.y / MAP_SIZE.height) * 100}%`,
										}}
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

							{/* Computer: invisible links over each drawing */}
							{chapters.map((chapter) => (
								<Link
									key={chapter.id}
									to={`/#${chapter.id}`}
									className={styles.hotspot}
									aria-label={`Chapitre ${chapter.number} · ${chapter.place} · ${STATE_LABELS[chapter.state]}`}
									aria-current={chapter.state === 'current' ? 'step' : undefined}
									onClick={onClose}
									style={{
										left: `${chapter.hotspot.left}%`,
										top: `${chapter.hotspot.top}%`,
										width: `${chapter.hotspot.width}%`,
										height: `${chapter.hotspot.height}%`,
									}}
								/>
							))}
						</div>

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
										onClick={onClose}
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
