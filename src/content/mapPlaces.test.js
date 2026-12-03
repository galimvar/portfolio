import { MAP_LAYOUTS } from './mapPlaces'
import { SECTIONS } from './sections'

// The coordinates are measured by hand on each drawing: these checks catch a typo
// (a road starting from the wrong place, a light outside its clickable area)
const NEAR = 20 // px of the drawing: a road ends at its place's light, give or take

/** The first and last points of an SVG path such as 'M422 250 C … 832 252' */
function pathEnds(path) {
	const numbers = path.match(/-?\d+(\.\d+)?/g).map(Number)
	return {
		start: { x: numbers[0], y: numbers[1] },
		end: { x: numbers.at(-2), y: numbers.at(-1) },
	}
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

describe.each(Object.entries(MAP_LAYOUTS))('the %s map', (name, layout) => {
	it('places every chapter', () => {
		expect(Object.keys(layout.places)).toEqual(SECTIONS.map((section) => section.id))
	})

	it('draws each road from the previous place to its own', () => {
		SECTIONS.slice(1).forEach((section, index) => {
			const previous = layout.places[SECTIONS[index].id]
			const place = layout.places[section.id]
			const { start, end } = pathEnds(place.pathFromPrevious)

			expect(distance(start, previous.point), `road to ${section.id}`).toBeLessThan(NEAR)
			expect(distance(end, place.point), `road to ${section.id}`).toBeLessThan(NEAR)
		})
	})

	it('puts each light inside its clickable area', () => {
		for (const [id, { point, hotspot }] of Object.entries(layout.places)) {
			const x = (point.x / layout.size.width) * 100
			const y = (point.y / layout.size.height) * 100

			expect(x, id).toBeGreaterThanOrEqual(hotspot.left)
			expect(x, id).toBeLessThanOrEqual(hotspot.left + hotspot.width)
			expect(y, id).toBeGreaterThanOrEqual(hotspot.top)
			expect(y, id).toBeLessThanOrEqual(hotspot.top + hotspot.height)
		}
	})
})
