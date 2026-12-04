import { SECTION_IDS } from '../content/sections'
import { getDiscoveredChapters } from './discoveredChapters'

const adventure = (visited, destinationId = null) =>
	getDiscoveredChapters({ isAdventure: true, visited, destinationId })

describe('getDiscoveredChapters', () => {
	it('shows every chapter in direct access, whatever was read', () => {
		expect(
			getDiscoveredChapters({ isAdventure: false, visited: [], destinationId: null }),
		).toEqual(SECTION_IDS)
	})

	it('opens the adventure at the inn, and only there', () => {
		expect(adventure([])).toEqual(['accueil'])
	})

	it('keeps the chapters already read', () => {
		expect(adventure(['accueil', 'profil'])).toEqual(['accueil', 'profil'])
	})

	it('reveals the chapter the visitor is heading to', () => {
		expect(adventure(['accueil'], 'profil')).toEqual(['accueil', 'profil'])
	})

	it('keeps the inn, even when the visitor lands straight on a later chapter', () => {
		expect(adventure([], 'contact')).toEqual(['accueil', 'contact'])
	})

	it('keeps the page order, whatever the order of the visits', () => {
		expect(adventure(['faq', 'accueil'], 'competences')).toEqual([
			'accueil',
			'competences',
			'faq',
		])
	})

	it('lists each chapter once, even when heading to one already read', () => {
		expect(adventure(['accueil', 'profil'], 'profil')).toEqual(['accueil', 'profil'])
	})

	it('ignores a hash that is not a chapter (the skip link goes to #contenu)', () => {
		expect(adventure(['accueil'], 'contenu')).toEqual(['accueil'])
	})
})
