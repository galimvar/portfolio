/**
 * Whether the visitor has scrolled to the very bottom of the page (issue #11):
 * the last section may be too short to ever reach the observed band of useActiveSection.
 *
 * @param {number} scrollTop - how far the page is scrolled (window.scrollY), in px
 * @param {number} viewportHeight - height of the visible window (window.innerHeight), in px
 * @param {number} pageHeight - height of the whole page (document.documentElement.scrollHeight)
 * @returns {boolean}
 */
export function isAtPageBottom(scrollTop, viewportHeight, pageHeight) {
	return scrollTop + viewportHeight >= pageHeight - 1
}
