import { SECTION_IDS } from '../content/sections'

/**
 * The chapters in the page (#80, docs/design.md "Chapitres à découvrir").
 *
 * In direct access, all six. In the adventure, only the discovered ones: the inn, the
 * chapters already read, and the one the visitor is heading to (the #chapter of the URL).
 * There is no list of its own to remember: it follows the visited chapters.
 *
 * @param {{
 *   isAdventure: boolean,
 *   visited: string[],
 *   destinationId: string | null,
 * }} situation - visited: chapter ids already read (useVisitedChapters) ·
 *   destinationId: the id in the URL's hash, without "#" ("profil", but also maybe
 *   "contenu", the skip link's target, which is not a chapter), or null without a hash
 * @returns {string[]} the ids of the chapters to show, each once, in page order (SECTION_IDS)
 */
export function getDiscoveredChapters({ isAdventure, visited, destinationId }) {
	if (!isAdventure) return SECTION_IDS
	return SECTION_IDS.filter(
		(id) => id === destinationId || visited.includes(id) || id === SECTION_IDS[0],
	)
}
