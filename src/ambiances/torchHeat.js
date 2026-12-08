/**
 * The guild's torches flare up when the pointer comes close (#15, docs/design.md
 * "La guilde"), and calm down slowly once it has gone.
 *
 * A torch has a heat, from 0 (quiet) to 1 (blazing). Each frame, the guild knows where the
 * heat should go (its target: 1 with the pointer on the torch, 0 far away) and how much time
 * went by since the last frame. The heat moves towards the target: quickly when it rises,
 * slowly when it falls. CSS reads it (--heat): a taller flame, more embers.
 */

/** How quickly a torch catches fire, in ms (the time to cover about two thirds of the way) */
export const HEAT_UP_TIME = 150

/** How slowly a torch calms down, in ms (the time to cover about two thirds of the way) */
export const COOL_DOWN_TIME = 1500

/**
 * @param {number} heat - the torch's heat now, from 0 to 1
 * @param {{ target: number, elapsed: number }} step - target: where the heat goes, from 0
 *   to 1 · elapsed: the time since the last frame, in ms
 * @returns {number} the torch's heat after this time
 */
export function nextHeat(heat, { target, elapsed }) {
	// Monte-t-on (la cible est au-dessus de la chaleur) ? Alors vite, sinon lentement
	const tau = target > heat ? HEAT_UP_TIME : COOL_DOWN_TIME
	// L'écart entre la chaleur et la cible
	const gap = heat - target
	// La part de l'écart qui reste après ce temps (entre 0 et 1)
	const stillLeft = Math.exp(-elapsed / tau)
	// La cible, plus ce qui reste de l'écart
	return target + stillLeft * gap
}
