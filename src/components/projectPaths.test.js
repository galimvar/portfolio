import { projectPath, projectsPath } from './projectPaths'

describe('projectPath', () => {
	it('leads to the project page', () => {
		expect(projectPath('viassist')).toBe('/projets/viassist')
	})

	it('keeps the active filter', () => {
		expect(projectPath('viassist', 'react')).toBe('/projets/viassist?tag=react')
	})
})

describe('projectsPath', () => {
	it('leads to the project list', () => {
		expect(projectsPath()).toBe('/#projets')
	})

	// The search comes before the hash, or the browser reads "?tag=…" as part of the hash
	it('keeps the active filter', () => {
		expect(projectsPath('backend')).toBe('/?tag=backend#projets')
	})
})
