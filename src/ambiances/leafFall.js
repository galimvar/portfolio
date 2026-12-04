/**
 * The leaves a branch loses when the pointer shakes it (#16, docs/design.md "Le village natal").
 *
 * A branch keeps the list of its leaves falling right now. Each time the pointer moves
 * (once per frame at most, usePointer), the village asks: does this shake make a leaf fall?
 */

/** How long a leaf takes to reach the ground, in ms (the CSS animation, Village.module.css) */
export const LEAF_FALL_DURATION = 4000

/** The least time between two leaves of the same branch, in ms */
export const LEAF_COOLDOWN = 400

/** The most leaves of one branch falling at the same time */
export const MAX_FALLING_LEAVES = 6

/** From which agitation (0 = pointer far away, 1 = on the branch) a leaf can fall */
export const SHAKE_THRESHOLD = 0.5

/**
 * @param {{ id: number, bornAt: number }[]} leaves - the branch's leaves falling now, in the
 *   order they fell · bornAt: when the leaf fell, in ms (the same clock as now)
 * @param {{ now: number, agitation: number }} shake - now: the time, in ms
 *   (performance.now()) · agitation: how close the pointer is to the branch, from 0 to 1
 * @returns {{ id: number, bornAt: number }[]} the leaves falling after this shake. The very
 *   same list (same reference) when nothing changed: React then skips the render
 */
export function shakeBranch(leaves, { now, agitation }) {
	// 1. Les feuilles encore en l'air (tombées il y a moins de LEAF_FALL_DURATION)
	const stillFalling = leaves.filter((leaf) => now - leaf.bornAt < LEAF_FALL_DURATION)
	// 2. Si aucune n'a touché le sol, garder la liste d'origine (même référence)
	const kept = stillFalling.length === leaves.length ? leaves : stillFalling

	// 3. Les trois raisons de ne rien faire tomber
	if (agitation < SHAKE_THRESHOLD) return kept // la souris ne fait que passer
	const last = kept.at(-1)
	if (last && now - last.bornAt < LEAF_COOLDOWN) return kept // la dernière feuille vient de tomber
	if (kept.length >= MAX_FALLING_LEAVES) return kept // déjà MAX_FALLING_LEAVES en l'air

	// 4. Une feuille tombe : son id peut être `now`, unique grâce à l'attente
	return [...kept, { id: now, bornAt: now }]
}
