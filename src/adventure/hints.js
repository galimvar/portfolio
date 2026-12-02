/** Galimvar's hints come after 2 failures, then after 4: the same rule for the three games */
export const HINT_AFTER = [2, 4]

/**
 * The hint Galimvar gives after a number of failures.
 *
 * @template Hint - a text, or what a game needs to write it (the lute: a function of the melody)
 * @param {Hint[]} hints - the game's two hints, the gentlest first
 * @param {number} failures - how many times the visitor has failed so far
 * @returns {Hint | null} no hint before 2 failures, the first one from 2, the second from 4
 */
export function getHint(hints, failures) {
	if (failures < HINT_AFTER[0]) return null
	if (failures < HINT_AFTER[1]) return hints[0]
	return hints[1]
}
