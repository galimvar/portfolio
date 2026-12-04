/**
 * The runes of the tower's seal light up when the pointer passes close to them (#14,
 * docs/design.md "La tour du mage").
 *
 * Once per frame at most (usePointer), the tower asks: how bright is each rune, given where
 * the pointer is? 1 = the pointer is on the rune, 0 = it is too far. Then CSS does the rest:
 * a rune lights up quickly, and fades out slowly once the pointer has gone (Tower.module.css).
 */

/** Distance (px) from which a rune feels the pointer */
export const RUNE_REACH = 90

/**
 * @param {{ x: number, y: number }[]} runes - the centre of each rune on the screen, in px
 * @param {{ x: number, y: number }} pointer - where the pointer is, in px (same coordinates)
 * @param {number} [reach] - the distance (px) at which a rune goes dark
 * @returns {number[]} the glow of each rune, in the same order, from 0 (dark) to 1 (lit)
 */
export function runeGlows(runes, pointer, reach = RUNE_REACH) {
	return runes.map((rune) => {
		const distance = Math.hypot(rune.x - pointer.x, rune.y - pointer.y)
		return Math.max(0, 1 - distance / reach)
	})
}
