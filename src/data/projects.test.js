import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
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

	// Content rule (docs/design.md, "Cartes de projets"): a personal project is a solo project.
	// getContextLabel relies on it and never reads teamSize for personal projects.
	it('only has solo personal projects', () => {
		for (const project of PROJECTS.filter(
			(candidate) => candidate.context.kind === 'personal',
		)) {
			expect(project.context.teamSize, project.slug).toBe(1)
		}
	})

	// Content rules (docs/design.md, "Page projet"): every page tells its story in short blocks,
	// and "Mon rôle" only exists for team projects (alone, the answer would be "everything")
	describe('project page texts', () => {
		const MAX_LENGTH = 600 // about 4 sentences: a recruiter skims

		it('gives every project a description, a challenge and what was learned', () => {
			for (const project of PROJECTS) {
				for (const field of ['description', 'challenge', 'learned']) {
					expect(project[field], `${project.slug}.${field}`).toEqual(expect.any(String))
					expect(project[field].trim(), `${project.slug}.${field}`).not.toBe('')
				}
			}
		})

		it('gives a role to team projects only', () => {
			for (const project of PROJECTS) {
				if (project.context.teamSize > 1) {
					expect(project.role, `${project.slug}.role`).toEqual(expect.any(String))
				} else {
					expect(project.role, `${project.slug}.role`).toBeNull()
				}
			}
		})

		it('keeps every text short', () => {
			for (const project of PROJECTS) {
				for (const field of ['description', 'role', 'challenge', 'learned']) {
					const length = project[field]?.length ?? 0
					expect(length, `${project.slug}.${field}`).toBeLessThanOrEqual(MAX_LENGTH)
				}
			}
		})
	})

	// Content rules (docs/design.md, "Page projet"): a screenshot is described for screen readers,
	// declares its size (no layout shift while it loads) and points to a real file in public/
	describe('screenshots', () => {
		const screenshots = PROJECTS.flatMap((project) =>
			[...project.screenshots.desktop, ...project.screenshots.mobile].map((shot) => ({
				...shot,
				label: `${project.slug} ${shot.src}`,
			})),
		)

		it('describes every screenshot', () => {
			for (const shot of screenshots) {
				expect(shot.alt?.trim(), shot.label).toBeTruthy()
			}
		})

		it('declares the size of every screenshot', () => {
			for (const shot of screenshots) {
				expect(Number.isInteger(shot.width) && shot.width > 0, shot.label).toBe(true)
				expect(Number.isInteger(shot.height) && shot.height > 0, shot.label).toBe(true)
			}
		})

		it('points every screenshot to a WebP file in public/', () => {
			for (const shot of screenshots) {
				expect(shot.src, shot.label).toMatch(/^\/projects\/[a-z0-9-]+\.webp$/)
				expect(
					// Tests run from the project root; jsdom's URL would not reach the file system
					existsSync(resolve('public', `.${shot.src}`)),
					shot.label,
				).toBe(true)
			}
		})
	})

	it('only links to https addresses', () => {
		for (const project of PROJECTS) {
			for (const url of Object.values(project.links).filter(Boolean)) {
				expect(url, project.slug).toMatch(/^https:\/\//)
			}
		}
	})
})
