import { getCategories } from './technologies'

describe('getCategories', () => {
	// TODO(human): turn the examples of getCategories' comment into tests,
	// then add the edge cases you decided on (duplicates, unknown id, order).
	// Pure function: no render, no async, just
	//   expect(getCategories(['react', 'javascript'])).toEqual(['frontend'])
	// (toEqual compares the content of arrays; toBe would compare the arrays themselves)
	it.todo('deduces frontend from frontend technologies')
	it.todo('deduces backend from backend technologies')
	it.todo('deduces both categories for a fullstack project')
	it.todo('returns no category for technologies used on both sides or tooling')

	it('never throws', () => {
		expect(() => getCategories(['react', 'unknown-technology'])).not.toThrow()
	})
})
