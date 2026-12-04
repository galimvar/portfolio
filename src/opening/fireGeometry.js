/**
 * The geometry of the burning parchment (#18, docs/design.md "Écran d'ouverture").
 *
 * The fire is a huge ring of parchment with a ragged hole where the rune circle is: the
 * ring grows (transform: scale), so the hole spreads beyond the corners of the screen.
 *
 * Around the circle, everything is measured in "holes": 1 = the radius of the hole. The
 * screen only sets the size of one hole (--hole, in px), so a resized window changes one
 * number, and the flames, scraps and smoke drawn at random stay where they are.
 */

/** Under this width (40rem, as in the CSS), the circle takes more room and fewer flames burn */
export const NARROW_WIDTH = 640

/**
 * Where the circle sits and how far the fire must go.
 *
 * @param {number} width - of the screen, in px
 * @param {number} height - of the screen, in px
 * @returns {{ cy: number, hole: number, outer: number, end: number }}
 *   cy: the circle's center, from the top (px) · hole: its radius (px) ·
 *   outer: the ring's outer radius, enough to cover the screen (px) ·
 *   end: the ring's final scale, when the hole has passed every corner
 */
export function measureFire(width, height) {
	const cy = height * 0.4
	const hole = Math.min(width, height) * (width <= NARROW_WIDTH ? 0.3 : 0.24)
	// The farthest corner from the circle's center
	const far = Math.hypot(width / 2, Math.max(cy, height - cy))
	return { cy, hole, outer: far * 1.1, end: (far * 1.15) / hole }
}

/** A point at a distance and an angle (radians) from the center, rounded for the markup */
function at(distance, angle) {
	return {
		x: Number((Math.cos(angle) * distance).toFixed(3)),
		y: Number((Math.sin(angle) * distance).toFixed(3)),
	}
}

/**
 * The burnt edge of the hole: a circle whose radius wavers, as an SVG path (in holes).
 *
 * @param {() => number} random - Math.random, or a fixed sequence in tests
 */
export function raggedEdge(random) {
	const points = []
	for (let i = 0; i < 90; i++) {
		const angle = (i / 90) * Math.PI * 2
		const radius =
			1.02 +
			0.05 * Math.sin(angle * 7) +
			0.035 * Math.sin(angle * 13 + 1) +
			0.03 * (random() - 0.5)
		const { x, y } = at(radius, angle)
		points.push(`${x} ${y}`)
	}
	return `M ${points.join(' L ')} Z`
}

/** A number between min and max */
function between(random, min, max) {
	return Number((min + random() * (max - min)).toFixed(3))
}

/**
 * Everything drawn at random once, when the intro opens.
 *
 * @param {boolean} isNarrow - a phone: fewer flames and scraps
 * @param {() => number} [random]
 */
export function makeFire(isNarrow, random = Math.random) {
	const flameCount = isNarrow ? 44 : 64
	// Tongues of fire, evenly spread around the edge, each one with its own flicker
	const flames = Array.from({ length: flameCount }, (_, i) => ({
		angle: between(random, -2, 2) + (i / flameCount) * 360,
		size: between(random, 0.6, 1.3),
		speed: between(random, 0.1, 0.22),
		phase: between(random, 0, 1),
	}))

	// Scraps of burning paper, torn off the edge as it passes, lifted by the heat
	const scraps = Array.from({ length: isNarrow ? 22 : 36 }, () => ({
		angle: between(random, 0, 360),
		size: between(random, 0.07, 0.14),
		delay: between(random, 0.8, 1.9),
		life: between(random, 0.7, 1.2),
		dx: between(random, -0.4, 0.4),
		dy: -between(random, 0.5, 1.4),
		spin: Math.round(between(random, -270, 270)),
	}))

	// Smoke puffs around the circle, drifting out and up
	const smoke = Array.from({ length: 14 }, () => {
		const angle = between(random, 0, Math.PI * 2)
		const distance = between(random, 1, 2.5)
		const from = at(distance, angle)
		const to = at(distance * 2.2, angle)
		return {
			size: between(random, 0.6, 1.4),
			from,
			to: { x: to.x, y: Number((to.y - 2).toFixed(3)) },
			delay: between(random, 0.6, 1.5),
		}
	})

	// Sparks flying out of the circle when it catches fire
	const embers = Array.from({ length: 30 }, () => {
		const angle = between(random, 0, Math.PI * 2)
		const to = at(between(random, 2, 4.5), angle)
		return {
			from: at(0.95, angle),
			to: { x: to.x, y: Number((to.y - 0.6).toFixed(3)) },
			delay: between(random, 0.3, 0.9),
		}
	})

	return { edge: raggedEdge(random), flames, scraps, smoke, embers }
}
