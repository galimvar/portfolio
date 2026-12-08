/**
 * A small seeded random generator (Park-Miller): the same seed gives the same sequence.
 * A decor drawn with it looks the same at every visit and every render, instead of its
 * stars or its dust jumping around each time React renders.
 *
 * @param {number} seed - a whole number above 0
 * @returns {() => number} a function giving the next number, between 0 and 1
 */
export function seededRandom(seed) {
	let state = seed
	return () => {
		state = (state * 16807) % 2147483647
		return (state - 1) / 2147483646
	}
}
