import { pickActiveSection } from './pickActiveSection'

const IDS = ['profil', 'projets', 'contact']

describe('pickActiveSection', () => {
	it('returns null when the band is empty', () => {
		expect(pickActiveSection(IDS, new Set())).toBeNull()
	})

	it('returns the only section inside the band', () => {
		expect(pickActiveSection(IDS, new Set(['projets']))).toBe('projets')
	})

	it('ignores ids that are not observed sections', () => {
		expect(pickActiveSection(IDS, new Set(['absent-section']))).toBeNull()
	})

	it('picks the lowest section in the page when two of them share the band', () => {
		// Scrolling down, the next section enters the band from below: the active link
		// switches as soon as its title reaches the middle of the screen
		expect(pickActiveSection(IDS, new Set(['projets', 'profil']))).toBe('projets')
	})
})
