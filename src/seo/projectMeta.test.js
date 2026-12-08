import { PROJECTS } from '../data/projects'
import { projectMeta } from './projectMeta'
import { DEFAULT_SHARE_IMAGE, MAX_DESCRIPTION_LENGTH } from './site'

/** A project like the real ones, with only what its preview needs */
const project = (fields) => ({
	slug: 'adalgo',
	title: 'Adalgo',
	summary: 'Des exercices résolus en trois temps.',
	screenshots: { desktop: [{ src: '/projects/adalgo-desktop.webp' }], mobile: [] },
	...fields,
})

describe('projectMeta', () => {
	it('titles the preview like the browser tab: the project, then the site', () => {
		expect(projectMeta(project()).title).toBe('Adalgo · Rémy Lagarre')
	})

	it('describes the project with the sentence of its card', () => {
		expect(projectMeta(project()).description).toBe('Des exercices résolus en trois temps.')
	})

	it('shortens a long sentence on a word, with an ellipsis, within the length shown whole', () => {
		const summary =
			'Une application de gestion des stocks pour une recyclerie : une API Express documentée avec Swagger, une base PostgreSQL et une interface React avec des graphiques de suivi.'
		const { description } = projectMeta(project({ summary }))

		expect(description.length).toBeLessThanOrEqual(MAX_DESCRIPTION_LENGTH)
		expect(description.endsWith('…')).toBe(true)
		// Cut between two words, never inside one: what is kept is the start of the sentence
		expect(summary.startsWith(description.slice(0, -1))).toBe(true)
		expect(summary[description.length - 1]).toBe(' ')
	})

	it('keeps room for the ellipsis when the last space that fits is right at the limit', () => {
		// The only space is at index MAX_DESCRIPTION_LENGTH: keeping everything before it, plus "…",
		// would be one character too many
		const summary = `${'a'.repeat(MAX_DESCRIPTION_LENGTH - 10)} bbbbbbbbb ccc`
		const { description } = projectMeta(project({ summary }))

		expect(summary[MAX_DESCRIPTION_LENGTH]).toBe(' ')
		expect(description.length).toBeLessThanOrEqual(MAX_DESCRIPTION_LENGTH)
		expect(description.endsWith('…')).toBe(true)
	})

	it('shows the crop of its desktop screenshot', () => {
		expect(projectMeta(project()).image).toBe('/share/projects/adalgo.jpg')
	})

	it("shows the portfolio's preview when the project has no desktop screenshot", () => {
		const withoutScreenshot = project({ screenshots: { desktop: [], mobile: [] } })
		expect(projectMeta(withoutScreenshot).image).toBe(DEFAULT_SHARE_IMAGE)
	})

	it('gives every real project a description within the length shown whole', () => {
		for (const real of PROJECTS) {
			expect(projectMeta(real).description.length).toBeLessThanOrEqual(MAX_DESCRIPTION_LENGTH)
		}
	})
})
