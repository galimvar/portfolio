import { filterProjects } from '../data/filterProjects'
import { PROJECTS } from '../data/projects'
import { getProjectBySlug, getProjectPage, getProjects } from './projectsService'

describe('projectsService', () => {
	it('returns every project, in display order', async () => {
		const projects = await getProjects()
		expect(projects.map((project) => project.slug)).toEqual(
			PROJECTS.map((project) => project.slug),
		)
	})

	it('returns copies: modifying a result does not touch the shared data', async () => {
		const [first] = await getProjects()
		first.title = 'Modified'
		expect(PROJECTS[0].title).not.toBe('Modified')
	})

	it('finds a project by its slug', async () => {
		const project = await getProjectBySlug('viassist')
		expect(project.title).toBe('Vi’Assist')
	})

	it('returns null for an unknown slug', async () => {
		expect(await getProjectBySlug('does-not-exist')).toBeNull()
	})

	// Red until the TODO(human) of getAdjacentProjects is written
	it('gives a project page its project and its neighbours', async () => {
		const [first, second, third] = PROJECTS
		const page = await getProjectPage(second.slug)

		expect(page.project.title).toBe(second.title)
		expect(page.previous).toEqual({ slug: first.slug, title: first.title })
		expect(page.next).toEqual({ slug: third.slug, title: third.title })
	})

	it('returns no page for an unknown slug', async () => {
		expect(await getProjectPage('does-not-exist')).toBeNull()
	})

	// Red until the TODO(human) of getProjectPage is written
	it('takes the neighbours among the filtered projects', async () => {
		// The last backend project: among all projects, its neighbours are not backend ones
		const backend = filterProjects(PROJECTS, 'backend')
		const first = backend[0]
		const beforeLast = backend.at(-2)
		const last = backend.at(-1)
		const page = await getProjectPage(last.slug, 'backend')

		expect(page.previous).toEqual({ slug: beforeLast.slug, title: beforeLast.title })
		expect(page.next).toEqual({ slug: first.slug, title: first.title })
	})
})
