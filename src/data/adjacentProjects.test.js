import { getAdjacentProjects } from './adjacentProjects'

// Small fake projects: the tests stay true whatever the real data becomes
const a = { slug: 'a' }
const b = { slug: 'b' }
const c = { slug: 'c' }
const projects = [a, b, c]

describe('getAdjacentProjects', () => {
	it('finds the previous and the next project', () => {
		expect(getAdjacentProjects(projects, 'b')).toEqual({ previous: a, next: c })
	})

	// The list loops (docs/design.md, "Page projet"): before the first comes the last
	it('gives the last project as previous of the first one', () => {
		expect(getAdjacentProjects(projects, 'a')).toEqual({ previous: c, next: b })
	})

	it('gives the first project as next of the last one', () => {
		expect(getAdjacentProjects(projects, 'c')).toEqual({ previous: b, next: a })
	})

	it('returns no neighbour for an unknown slug', () => {
		// toEqual would accept undefined for null: toStrictEqual tells them apart
		expect(getAdjacentProjects(projects, 'zzz')).toStrictEqual({ previous: null, next: null })
	})

	it('returns no neighbour when the project is alone', () => {
		// With one project, "previous" and "next" would be the project itself
		expect(getAdjacentProjects([a], 'a')).toStrictEqual({ previous: null, next: null })
	})
})
