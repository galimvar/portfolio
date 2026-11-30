import { PROJECTS } from './projects'
import { TECHNOLOGIES } from './technologies'

/*
 * Data integrity: these tests catch content mistakes (a typo in a technology,
 * a duplicated slug, a missing summary) before they reach the site.
 */
describe('projects data', () => {
	it('has unique slugs', () => {
		const slugs = PROJECTS.map((project) => project.slug)
		expect(new Set(slugs).size).toBe(slugs.length)
	})

	it('uses URL-safe slugs', () => {
		for (const project of PROJECTS) {
			expect(project.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
		}
	})

	it('gives every project a title, a summary and at least one technology', () => {
		for (const project of PROJECTS) {
			expect(project.title, project.slug).toBeTruthy()
			expect(project.summary, project.slug).toBeTruthy()
			expect(project.technologies.length, project.slug).toBeGreaterThan(0)
		}
	})

	it('only uses technologies that exist in the catalogue', () => {
		for (const project of PROJECTS) {
			for (const id of project.technologies) {
				expect(TECHNOLOGIES, `${project.slug} uses "${id}"`).toHaveProperty(id)
			}
		}
	})

	it('only links to https addresses', () => {
		for (const project of PROJECTS) {
			for (const url of Object.values(project.links).filter(Boolean)) {
				expect(url, project.slug).toMatch(/^https:\/\//)
			}
		}
	})
})
