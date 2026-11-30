import { PROJECTS } from '../data/projects'
import { getProjectBySlug, getProjects } from './projectsService'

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
		expect(project.title).toBe("Vi'Assist")
	})

	it('returns null for an unknown slug', async () => {
		expect(await getProjectBySlug('does-not-exist')).toBeNull()
	})
})
