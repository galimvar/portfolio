import { countProjectsByTechnology } from './countProjectsByTechnology'

// Red until the TODO(human) of countProjectsByTechnology is written
describe('countProjectsByTechnology', () => {
	it('counts the projects using each technology', () => {
		const projects = [
			{ technologies: ['react', 'sql'] },
			{ technologies: ['react'] },
			{ technologies: ['java'] },
		]

		expect(countProjectsByTechnology(projects)).toEqual({ react: 2, sql: 1, java: 1 })
	})

	it('leaves out the technologies no project uses', () => {
		expect(countProjectsByTechnology([{ technologies: ['react'] }])).not.toHaveProperty(
			'docker',
		)
	})

	it('gives an empty count without projects', () => {
		expect(countProjectsByTechnology([])).toEqual({})
	})

	it('does not change the projects', () => {
		const projects = [{ technologies: ['react', 'sql'] }]

		countProjectsByTechnology(projects)

		expect(projects).toEqual([{ technologies: ['react', 'sql'] }])
	})
})
