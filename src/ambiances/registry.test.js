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
		expect(getAmbianceName('competences')).toBe('tower')
		expect(getAmbianceName('projets')).toBe('guild')
		expect(getAmbianceName('faq')).toBe('oracle')
		expect(getAmbianceName('contact')).toBe('sunrise')
	})

	it('falls back on a section without an ambiance', () => {
		expect(getAmbianceName('nulle-part')).toBe(FALLBACK_AMBIANCE)
	})

	it('falls back when no chapter is active', () => {
		expect(getAmbianceName(null)).toBe(FALLBACK_AMBIANCE)
	})
})
