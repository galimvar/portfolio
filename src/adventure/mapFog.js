/**
 * The fog over the adventure map (#80, docs/design.md "Carte et voyage", "Le brouillard").
 *
 * The whole map is covered with puffs of fog, laid on a slightly irregular grid. Each puff
 * belongs to the nearest place: the map is cut into six regions, and a discovered place
 * clears its whole region. Around a discovered place, there is always a clear patch, even
 * where the puffs of a neighbouring region would spill over it.
 *
 * Everything is in image pixels, like the places (src/content/mapPlaces.js).
 */

/** A small, seeded random generator: the same fog at every opening, on every screen */
function seeded(seed) {
	let state = seed
	return () => {
		state = (state * 16807) % 2147483647
		return state / 2147483647
	}
}

/**
 * @param {{ size: { width: number, height: number }, places: Record<string, { point: { x: number, y: number } }> }} layout
 * @returns {{ puffs: { chapterId: string, x: number, y: number, size: number }[], clearRadius: number }}
 *   size: the puff's width (its height is two thirds of it) · clearRadius: the clear patch
 *   around a discovered place
 */
export function makeMapFog({ size, places }) {
	const { width, height } = size
	// A wide map gets more columns than a tall one: the puffs keep a similar size on screen
	const columns = width > height ? 18 : 9
	const cell = width / columns
	const rows = Math.ceil(height / cell)
	const random = seeded(7)
	const points = Object.entries(places).map(([id, place]) => [id, place.point])

	const puffs = []
	// One row and one column beyond each edge: no bare border
	for (let row = -1; row <= rows; row++) {
		for (let column = -1; column <= columns; column++) {
			const x = (column + 0.5 + (random() - 0.5) * 0.7) * cell
			const y = (row + 0.5 + (random() - 0.5) * 0.7) * cell
			// The nearest place. Distances count a little more up and down: the places
			// sit in rows, and each region should keep to its own row
			let chapterId = null
			let best = Infinity
			for (const [id, point] of points) {
				const distance = Math.hypot(x - point.x, (y - point.y) * 1.3)
				if (distance < best) {
					best = distance
					chapterId = id
				}
			}
			puffs.push({ chapterId, x, y, size: cell * (2 + random()) })
		}
	}
	return { puffs, clearRadius: cell * 2.5 }
}

/**
 * The puffs still over the map, region by region.
 *
 * @param {ReturnType<typeof makeMapFog>} fog
 * @param {Record<string, { point: { x: number, y: number } }>} places
 * @param {string[]} foggedIds - the regions under fog (places not discovered yet)
 * @returns {Record<string, { x: number, y: number, size: number }[]>} the puffs of each fogged
 *   region, without those over the clear patch of a discovered place
 */
export function getFogRegions(fog, places, foggedIds) {
	const clearPoints = Object.entries(places)
		.filter(([id]) => !foggedIds.includes(id))
		.map(([, place]) => place.point)

	const regions = Object.fromEntries(foggedIds.map((id) => [id, []]))
	for (const puff of fog.puffs) {
		if (!foggedIds.includes(puff.chapterId)) continue
		const overClearPatch = clearPoints.some(
			(point) => Math.hypot(puff.x - point.x, puff.y - point.y) < fog.clearRadius,
		)
		if (!overClearPatch) regions[puff.chapterId].push(puff)
	}
	return regions
}
