import { getRoadDuration, getRoute, shouldTravel, VOYAGE_MAX_DURATION } from './voyage'

// A first visit in adventure mode, from the inn to the village: the voyage plays
const FIRST_TRIP = {
	isAdventure: true,
	reducedMotion: false,
	visited: ['accueil'],
	fromId: 'accueil',
	toId: 'profil',
}

// Red until the TODO(human) of shouldTravel is written
describe('shouldTravel', () => {
	it('plays the voyage to a chapter not read yet, in adventure mode', () => {
		expect(shouldTravel(FIRST_TRIP)).toBe(true)
	})

	it('goes directly in direct access', () => {
		expect(shouldTravel({ ...FIRST_TRIP, isAdventure: false })).toBe(false)
	})

	it('goes directly when the visitor reduces motion', () => {
		expect(shouldTravel({ ...FIRST_TRIP, reducedMotion: true })).toBe(false)
	})

	it('goes directly to a chapter already read: the voyage plays once per place', () => {
		expect(shouldTravel({ ...FIRST_TRIP, visited: ['accueil', 'profil'] })).toBe(false)
	})

	it('goes directly when the chosen chapter is the one being read', () => {
		expect(shouldTravel({ ...FIRST_TRIP, toId: 'accueil' })).toBe(false)
	})

	it('goes directly when no chapter is being read yet (nowhere to start from)', () => {
		expect(shouldTravel({ ...FIRST_TRIP, fromId: null })).toBe(false)
	})
})

describe('getRoute', () => {
	it('follows the roads forward, one after the other', () => {
		expect(getRoute('accueil', 'competences')).toEqual([
			{ id: 'profil', backward: false },
			{ id: 'competences', backward: false },
		])
	})

	it('goes back up the same roads, from their end', () => {
		expect(getRoute('competences', 'accueil')).toEqual([
			{ id: 'competences', backward: true },
			{ id: 'profil', backward: true },
		])
	})

	it('has no road for the same chapter or an unknown one', () => {
		expect(getRoute('profil', 'profil')).toEqual([])
		expect(getRoute(null, 'profil')).toEqual([])
	})
})

describe('getRoadDuration', () => {
	it('gives 2 seconds to a single road', () => {
		expect(getRoadDuration(1)).toBe(2000)
	})

	it('speeds up so that a long journey fits in the maximum duration', () => {
		expect(getRoadDuration(5) * 5).toBe(VOYAGE_MAX_DURATION)
	})
})
