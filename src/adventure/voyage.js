import { SECTION_IDS } from '../content/sections'

/**
 * The voyage between two chapters (docs/design.md, "Carte et voyage"): the ink map fills
 * the screen and the road writes itself from the chapter being read to the chosen one.
 */

/** The whole voyage lasts at most this long, however many roads it draws (ms) */
export const VOYAGE_MAX_DURATION = 2500
/** One road alone takes this long (ms) */
const ROAD_DURATION = 2000

/**
 * Should choosing a chapter play the voyage, or go there directly?
 *
 * @param {{
 *   isAdventure: boolean,
 *   reducedMotion: boolean,
 *   visited: string[],
 *   fromId: string | null,
 *   toId: string,
 * }} situation
 * @returns {boolean}
 */
export function shouldTravel({ isAdventure, reducedMotion, visited, fromId, toId }) {
	return (
		isAdventure &&
		!reducedMotion &&
		fromId !== null &&
		fromId !== toId &&
		!visited.includes(toId)
	)
}

/**
 * The roads drawn by a voyage, in the order the quill follows them.
 * A road is named after the chapter it leads to (MAP_PLACES[id].pathFromPrevious):
 * going back up the map draws the same roads, from their end.
 *
 * @returns {{ id: string, backward: boolean }[]}
 * @example getRoute('accueil', 'competences') // profil, then competences
 * @example getRoute('competences', 'accueil') // competences, then profil, backward
 */
export function getRoute(fromId, toId) {
	const from = SECTION_IDS.indexOf(fromId)
	const to = SECTION_IDS.indexOf(toId)
	if (from === -1 || to === -1 || from === to) return []

	if (from < to) {
		return SECTION_IDS.slice(from + 1, to + 1).map((id) => ({ id, backward: false }))
	}
	return SECTION_IDS.slice(to + 1, from + 1)
		.reverse()
		.map((id) => ({ id, backward: true }))
}

/**
 * How long each road takes, so that a long journey still fits in VOYAGE_MAX_DURATION.
 *
 * @param {number} roadCount
 * @returns {number} duration of one road, in ms
 */
export function getRoadDuration(roadCount) {
	if (roadCount === 0) return 0
	return Math.min(ROAD_DURATION, VOYAGE_MAX_DURATION / roadCount)
}
