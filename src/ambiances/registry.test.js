import { AMBIANCE_BY_SECTION, FALLBACK_AMBIANCE, getAmbianceName } from './registry'
import { SECTION_IDS } from '../content/sections'

describe('ambiance registry', () => {
	it('assigns an ambiance to every chapter', () => {
		for (const id of SECTION_IDS) {
			expect(AMBIANCE_BY_SECTION[id]).toBeDefined()
		}
	})

	it("returns the chapter's ambiance when it is built", () => {
		expect(getAmbianceName('accueil')).toBe('inn')
		expect(getAmbianceName('profil')).toBe('village')
		expect(getAmbianceName('faq')).toBe('starryNight')
	})

	it('falls back when the ambiance is not built yet', () => {
		// 'runes' is planned for the mage's tower, but not built yet
		expect(getAmbianceName('competences')).toBe(FALLBACK_AMBIANCE)
	})

	it('falls back when no chapter is active', () => {
		expect(getAmbianceName(null)).toBe(FALLBACK_AMBIANCE)
	})
})
