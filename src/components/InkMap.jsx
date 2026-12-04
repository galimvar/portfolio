import { useMemo } from 'react'
import { getFogRegions, makeMapFog } from '../adventure/mapFog'
import { getChapterState } from '../adventure/visitedChapters'
import { placeStyle } from '../content/mapPlaces'
import { SECTIONS } from '../content/sections'
import styles from './InkMap.module.css'

/**
 * The old ink map with its roads and lights, shared by the adventure map and the voyage.
 *
 * - Without `route` (the map): the roads already travelled write themselves one after
 *   the other, a gold glow marks the current chapter.
 * - With `route` (the voyage): the roads already travelled are drawn at once, then the
 *   route writes itself, its region's fog clears, and the gold glow lights up on arrival.
 * - In both: the places not discovered yet stay under the fog (src/adventure/mapFog.js).
 *
 * @param {{
 *   visited: string[],
 *   currentId: string | null,
 *   route?: { id: string, backward: boolean }[],
 *   roadDuration?: number,
 *   layout: typeof import('../content/mapPlaces').MAP_LAYOUTS.wide,
 *   children?: import('react').ReactNode,
 * }} props - layout: the drawing for this screen (useMapLayout); children are laid over the
 *   map (links, Galimvar…)
 */
export default function InkMap({ visited, currentId, route, roadDuration = 0, layout, children }) {
	const { image, size, places } = layout
	const isVoyage = Boolean(route)
	const destinationId = isVoyage && route.length > 0 ? route.at(-1).id : null
	const routeIds = isVoyage ? route.map((road) => road.id) : []

	const chapters = SECTIONS.map((section) => ({
		...section,
		// During a voyage, the gold glow waits at the destination; the departure is a read chapter
		state: isVoyage
			? section.id === destinationId
				? 'arrival'
				: visited.includes(section.id) || section.id === currentId
					? 'visited'
					: 'ahead'
			: getChapterState(section.id, visited, currentId),
		...places[section.id],
	}))
	const roads = chapters.filter((chapter) => chapter.pathFromPrevious)
	// The map draws the roads already travelled; the voyage draws them at once, and inks its route
	const inkedRoads = roads.filter(
		(chapter) =>
			!routeIds.includes(chapter.id) && ['visited', 'current'].includes(chapter.state),
	)
	const comingRoads = roads.filter(
		(chapter) => !routeIds.includes(chapter.id) && !inkedRoads.includes(chapter),
	)

	// The same fog at every opening, computed once per drawing
	const fog = useMemo(() => makeMapFog(layout), [layout])
	const fogRegions = getFogRegions(
		fog,
		places,
		chapters
			.filter((chapter) => ['ahead', 'arrival'].includes(chapter.state))
			.map((chapter) => chapter.id),
	)

	return (
		<div
			className={styles.map}
			style={{
				// The map keeps its drawing's proportions: everything on it is placed in %
				aspectRatio: `${size.width} / ${size.height}`,
				'--road-duration': `${roadDuration}ms`,
				'--road-count': route?.length ?? 0,
			}}
		>
			<img
				src={image}
				alt=""
				width={size.width}
				height={size.height}
				className={styles.image}
			/>
			<svg
				aria-hidden="true"
				className={styles.roads}
				viewBox={`0 0 ${size.width} ${size.height}`}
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
						<feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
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
							className={isVoyage ? styles.drawn : styles.ink}
							// One road after the other, like a quill going on
							style={{ '--road': index }}
						/>
					))}
					{isVoyage &&
						route.map((road, index) => (
							<path
								key={road.id}
								d={places[road.id].pathFromPrevious}
								pathLength="1"
								className={styles.travel}
								data-backward={road.backward}
								style={{ '--road': index }}
							/>
						))}
				</g>
			</svg>

			<div aria-hidden="true" className={styles.fog}>
				{Object.entries(fogRegions).map(([id, puffs]) => (
					<div
						key={id}
						className={styles.region}
						data-region={id}
						// The voyage's destination: its fog clears when the quill arrives
						data-clearing={id === destinationId}
					>
						{puffs.map((puff) => (
							<span
								key={`${puff.x} ${puff.y}`}
								className={styles.puff}
								style={{
									...placeStyle(puff, size),
									width: `${(puff.size / size.width) * 100}%`,
								}}
							/>
						))}
					</div>
				))}
			</div>

			{chapters.map((chapter) => (
				<span
					key={chapter.id}
					aria-hidden="true"
					className={styles.light}
					data-state={chapter.state}
					style={placeStyle(chapter.point, size)}
				/>
			))}

			{children}
		</div>
	)
}
