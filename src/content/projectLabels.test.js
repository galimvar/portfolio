import { getContextLabel } from './projectLabels'

describe('getContextLabel', () => {
	it('names a school team project in direct mode', () => {
		expect(getContextLabel({ kind: 'school', teamSize: 4 }, false)).toBe(
			"Projet d'école · En équipe de 4",
		)
	})
	it('names a school team project in adventure mode', () => {
		expect(getContextLabel({ kind: 'school', teamSize: 4 }, true)).toBe(
			'Quête académique · Compagnie de 4',
		)
	})
	it('names a pair project in both modes', () => {
		expect(getContextLabel({ kind: 'school', teamSize: 2 }, false)).toBe(
			"Projet d'école · En équipe de 2",
		)
		expect(getContextLabel({ kind: 'school', teamSize: 2 }, true)).toBe(
			'Quête académique · Compagnie de 2',
		)
	})
	it('names a solo project in both modes', () => {
		expect(getContextLabel({ kind: 'school', teamSize: 1 }, true)).toBe(
			'Quête académique en solo',
		)
		expect(getContextLabel({ kind: 'school', teamSize: 1 }, false)).toBe(
			"Projet d'école en solo",
		)
	})
	it('names a personal project in both modes', () => {
		expect(getContextLabel({ kind: 'personal', teamSize: 1 }, true)).toBe(
			'Quête personnelle en solo',
		)
		expect(getContextLabel({ kind: 'personal', teamSize: 1 }, false)).toBe('Projet personnel')
	})
})
