import { GUILD_PAINTING } from './guildPainting'
import { INN_PAINTING } from './innPainting'
import { ORACLE_PAINTING } from './oraclePainting'
import { getAmbianceName } from './registry'
import { SUNRISE_PAINTING } from './sunrisePainting'
import { TOWER_PAINTING } from './towerPainting'
import { VILLAGE_PAINTING } from './villagePainting'
import { SECTION_IDS } from '../content/sections'
/**
 * The painting each ambiance shows first (#103). The village gate shows its night first: the
 * dawn comes later. The starry night has no painting (it is drawn in CSS).
 */
export const FIRST_PAINTING = {
	inn: INN_PAINTING.image,
	village: VILLAGE_PAINTING.image,
	tower: TOWER_PAINTING.image,
	guild: GUILD_PAINTING.image,
	oracle: ORACLE_PAINTING.image,
	sunrise: SUNRISE_PAINTING.night,
}

/**
 * The painting to ask for at once, on arriving (#103): the one of the decor the visitor is
 * about to see. Without it, the browser only discovers the painting once the decor's code
 * has arrived: one round trip later.
 *
 * @param {{ isAdventure: boolean, pathname: string, hash: string }} arrival - the mode
 *   saved from a previous visit, and the address the visitor arrives at (location.pathname,
 *   location.hash, e.g. '/' and '#competences')
 * @returns {string | null} the painting's address, or null when there is none to preload
 */
export function paintingToPreload({ isAdventure, pathname, hash }) {
	if (!isAdventure) return null
	if (pathname !== '/') return null

	const chapterId = hash.slice(1) || SECTION_IDS[0]
	return FIRST_PAINTING[getAmbianceName(chapterId)] ?? null
}

/**
 * Asks the browser for a picture now, before any component needs it, with a high priority:
 * when the decor shows its <img>, the picture is already there or on its way.
 *
 * @param {string | null} url - from paintingToPreload; nothing happens when null
 */
export function preloadPainting(url) {
	if (!url) return
	const link = document.createElement('link')
	// Attributes rather than properties: the same in every browser, and in jsdom for the tests
	link.setAttribute('rel', 'preload')
	link.setAttribute('as', 'image')
	link.setAttribute('href', url)
	link.setAttribute('fetchpriority', 'high')
	document.head.append(link)
}
