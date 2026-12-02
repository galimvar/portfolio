import { SECTION_IDS } from '../content/sections'

const STORAGE_KEY = 'chapitres-parcourus'

/**
 * The chapters the visitor has already read (docs/design.md, "Carte et voyage"):
 * a chapter counts once its section has been the active one while reading.
 */

/**
 * Adds a chapter to the visited ones.
 *
 * @param {string[]} visited - chapter ids already visited
 * @param {string | null} chapterId - the section being read, or null when none is visible
 * @returns {string[]} the visited chapters, each once, in page order (SECTION_IDS)
 */
export function addVisitedChapter(visited, chapterId) {
	if (!SECTION_IDS.includes(chapterId)) return visited
	if (visited.includes(chapterId)) return visited
	return SECTION_IDS.filter((id) => visited.includes(id) || id === chapterId)
}

/**
 * What a chapter looks like on the map.
 *
 * @returns {'current' | 'visited' | 'ahead'}
 */
export function getChapterState(chapterId, visited, currentId) {
	if (chapterId === currentId) return 'current'
	return visited.includes(chapterId) ? 'visited' : 'ahead'
}

/** @returns {string[]} the visited chapters saved by a previous visit, or none */
export function loadVisitedChapters() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
		if (Array.isArray(saved)) {
			// An old or hand-edited value may hold anything: keep only real chapters
			return SECTION_IDS.filter((id) => saved.includes(id))
		}
	} catch {}
	return []
}

/** Forgets every visited chapter: the adventure starts again from the inn. */
export function clearVisitedChapters() {
	try {
		localStorage.removeItem(STORAGE_KEY)
	} catch {}
}

/** Remembers the visited chapters for the next visit (silently, if storage is unavailable). */
export function saveVisitedChapters(visited) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(visited))
	} catch {}
}
