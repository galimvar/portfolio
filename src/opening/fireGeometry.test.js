import { makeFire, measureFire, raggedEdge } from './fireGeometry'

/** A random() that always answers the same thing */
const always = (value) => () => value

/** The distance of each point of an SVG path "M x y L x y ... Z" from the center */
function radii(path) {
	return path
		.replace(/[MLZ]/g, '')
		.trim()
		.split(/\s+/)
		.map(Number)
		.reduce((points, value, i) => {
			if (i % 2) points[points.length - 1].push(value)
			else points.push([value])
			return points
		}, [])
		.map(([x, y]) => Math.hypot(x, y))
}

describe('measureFire', () => {
	it('puts the circle at 40% of the height, its radius a quarter of the smaller side', () => {
		const { cy, hole } = measureFire(1280, 800)

		expect(cy).toBe(320)
		expect(hole).toBe(192)
	})

	it('gives the circle more room on a phone', () => {
		expect(measureFire(375, 760).hole).toBeCloseTo(112.5)
	})

	it.each([
		[1280, 800],
		[375, 760],
		[1920, 1080],
	])('covers a %i × %i screen at first, and burns past every corner at the end', (w, h) => {
		const { cy, hole, outer, end } = measureFire(w, h)
		const corners = [
			[0, 0],
			[w, 0],
			[0, h],
			[w, h],
		].map(([x, y]) => Math.hypot(x - w / 2, y - cy))
		const farthest = Math.max(...corners)

		// The ring's outer edge is beyond the corners: no gap at the start
		expect(outer).toBeGreaterThan(farthest)
		// The hole, ragged edge included (at least 0.9 hole), ends beyond the corners
		expect(hole * 0.9 * end).toBeGreaterThan(farthest)
	})
})

describe('raggedEdge', () => {
	it('draws a closed path of 90 points around the circle', () => {
		const path = raggedEdge(always(0.5))

		expect(path).toMatch(/^M .* Z$/)
		expect(radii(path)).toHaveLength(90)
	})

	it('wavers, but stays close to the circle whatever the dice say', () => {
		for (const value of [0, 0.5, 0.999]) {
			const distances = radii(raggedEdge(always(value)))

			expect(Math.min(...distances)).toBeGreaterThan(0.9)
			expect(Math.max(...distances)).toBeLessThan(1.15)
			expect(Math.max(...distances) - Math.min(...distances)).toBeGreaterThan(0.05)
		}
	})
})

describe('makeFire', () => {
	it('lights fewer flames and scraps on a phone', () => {
		expect(makeFire(false).flames).toHaveLength(64)
		expect(makeFire(true).flames).toHaveLength(44)
		expect(makeFire(false).scraps).toHaveLength(36)
		expect(makeFire(true).scraps).toHaveLength(22)
	})

	it('spreads the flames all around the edge', () => {
		const angles = makeFire(false, always(0.5)).flames.map((flame) => flame.angle)

		expect(angles[0]).toBe(0)
		expect(angles[16]).toBe(90)
		expect(angles[63]).toBeCloseTo(354.375)
	})

	it('lifts the scraps of paper: the heat carries them up', () => {
		for (const value of [0, 0.999]) {
			for (const scrap of makeFire(false, always(value)).scraps) {
				expect(scrap.dy).toBeLessThan(0)
			}
		}
	})

	it('starts the sparks on the circle, and sends them away', () => {
		for (const ember of makeFire(false).embers) {
			expect(Math.hypot(ember.from.x, ember.from.y)).toBeCloseTo(0.95, 2)
			expect(Math.hypot(ember.to.x, ember.to.y)).toBeGreaterThan(1.3)
		}
	})
})
