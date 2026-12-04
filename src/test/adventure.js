import { SECTION_IDS } from '../content/sections'

/**
 * A visitor who has already read every chapter: in the adventure, the whole page is
 * discovered (#80). For tests about a chapter's content, not about its discovery.
 */
export function discoverEveryChapter() {
	localStorage.setItem('chapitres-parcourus', JSON.stringify(SECTION_IDS))
}
