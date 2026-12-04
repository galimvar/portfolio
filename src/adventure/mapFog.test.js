import { MAP_LAYOUTS } from '../content/mapPlaces'
import { SECTION_IDS } from '../content/sections'
import { getFogRegions, makeMapFog } from './mapFog'

describe.each(Object.entries(MAP_LAYOUTS))('the fog of the %s map', (_, layout) => {
	const fog = makeMapFog(layout)
	const { width, height } = layout.size

	it('covers the whole map, edges included', () => {
		const xs = fog.puffs.map((puff) => puff.x)
		const ys = fog.puffs.map((puff) => puff.y)

		expect(Math.min(...xs)).toBeLessThan(0)
		expect(Math.max(...xs)).toBeGreaterThan(width)
		expect(Math.min(...ys)).toBeLessThan(0)
		expect(Math.max(...ys)).toBeGreaterThan(height)
	})

	it('gives every place a region of its own', () => {
		const regions = new Set(fog.puffs.map((puff) => puff.chapterId))

		expect([...regions].sort()).toEqual([...SECTION_IDS].sort())
	})

	it('lays the same fog at every opening', () => {
		expect(makeMapFog(layout)).toEqual(fog)
	})

	it('only keeps the regions still to discover', () => {
		const regions = getFogRegions(fog, layout.places, ['faq', 'contact'])

		expect(Object.keys(regions)).toEqual(['faq', 'contact'])
		expect(regions.faq.length).toBeGreaterThan(0)
	})

	it('never covers a discovered place, even with a neighbour under fog', () => {
		const regions = getFogRegions(
			fog,
			layout.places,
			SECTION_IDS.filter((id) => id !== 'competences'),
		)
		const tower = layout.places.competences.point
		const puffs = Object.values(regions).flat()

		for (const puff of puffs) {
			expect(Math.hypot(puff.x - tower.x, puff.y - tower.y)).toBeGreaterThanOrEqual(
				fog.clearRadius,
			)
		}
	})

	it('lifts the whole fog once every place is discovered', () => {
		expect(getFogRegions(fog, layout.places, [])).toEqual({})
	})
})
