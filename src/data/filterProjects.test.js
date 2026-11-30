import { filterProjects, isFilterTag } from './filterProjects'

// Small fake projects: the tests stay true whatever the real data becomes
const front = { slug: 'front', technologies: ['react', 'javascript'] }
const back = { slug: 'back', technologies: ['java', 'spring-boot'] }
const fullstack = { slug: 'fullstack', technologies: ['react', 'express', 'sql'] }
const tooling = { slug: 'tooling', technologies: ['javascript', 'tests'] }
const projects = [front, back, fullstack, tooling]

/** Slugs of the result: easier to read in a failing test than whole objects */
function slugsFor(tag) {
	return filterProjects(projects, tag).map((project) => project.slug)
}

describe('filterProjects', () => {
	it('returns every project when no filter is active', () => {
		expect(slugsFor(null)).toEqual(['front', 'back', 'fullstack', 'tooling'])
	})

	it('keeps the projects of a category, deduced from their technologies', () => {
		// 'tooling' has no category: JavaScript and tests belong to both sides
		expect(slugsFor('frontend')).toEqual(['front', 'fullstack'])
	})

	it('keeps a fullstack project in both categories', () => {
		expect(slugsFor('backend')).toEqual(['back', 'fullstack'])
		expect(slugsFor('frontend')).toContain('fullstack')
	})

	it('keeps the projects using a technology, in display order', () => {
		expect(slugsFor('javascript')).toEqual(['front', 'tooling'])
		expect(slugsFor('java')).toEqual(['back'])
	})

	it('never modifies the array it receives, and always returns a new one', () => {
		const received = [...projects]

		const all = filterProjects(received, null)
		const backend = filterProjects(received, 'backend')

		expect(received).toEqual(projects)
		// toBe compares references: is it the very same array object?
		expect(all).not.toBe(received)
		expect(backend).not.toBe(received)
	})
})

describe('isFilterTag', () => {
	it('accepts categories and technologies', () => {
		expect(isFilterTag('backend')).toBe(true)
		expect(isFilterTag('react')).toBe(true)
	})

	it('rejects anything else, including what an object inherits', () => {
		expect(isFilterTag('whatever')).toBe(false)
		expect(isFilterTag(null)).toBe(false)
		// 'toString' exists on every object: Object.hasOwn ignores it, the "in" operator would not
		expect(isFilterTag('toString')).toBe(false)
	})
})
