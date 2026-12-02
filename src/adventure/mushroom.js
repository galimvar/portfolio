import { RIGHT_MUSHROOM } from '../content/mushroom'

/**
 * The game's state:
 * - tried: the wrong mushrooms already picked, each once (to mark them "déjà essayé")
 * - failures: every wrong pick, even the same mushroom twice (for the hints)
 * - wrong: the wrong mushroom just picked, for Galimvar's comment, or null
 * - won: true once the right mushroom is picked
 */
export const initialMushroomState = { tried: [], failures: 0, wrong: null, won: false }

/**
 * The visitor puts a mushroom in the basket.
 *
 * @param {typeof initialMushroomState} game - the game so far
 * @param {string} mushroomId - the mushroom picked (an id of MUSHROOMS)
 * @returns {typeof initialMushroomState} the new state, without changing `game`
 */
export function pickMushroom(game, mushroomId) {
	if (game.won) return game
	if (mushroomId === RIGHT_MUSHROOM) return { ...game, wrong: null, won: true }
	return {
		...game,
		tried: game.tried.includes(mushroomId) ? game.tried : [...game.tried, mushroomId],
		failures: game.failures + 1,
		wrong: mushroomId,
	}
}
