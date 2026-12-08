/**
 * At the oracle's temple, a click (or a tap) in the void sends a shooting star from that
 * spot (#12, docs/design.md "Le temple de l'oracle"). In the void: on none of the page's
 * content, neither something to use (a link, a button, a field…) nor something to read (a
 * paragraph, a title, a picture…). Only the empty space around them.
 */

//CONTENT contains all the html balise which are not consider as void
const CONTENT =
	'a, button, summary, label, input, textarea, h1, h2, h3, h4, h5, h6, p, li, img, details, article, figure, select'
/**
 * @param {Element} target - the element the click landed on (event.target)
 * @returns {boolean} true when the click landed in the void
 */
export function isInTheVoid(target) {
	return !target.closest(CONTENT)
}
