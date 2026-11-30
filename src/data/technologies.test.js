import { getCategories } from './technologies'

describe('getCategories', () => {
	it('deduces frontend from frontend technologies', () => {
		expect(getCategories(['react', 'javascript'])).toEqual(['frontend'])
	})

	it('deduces backend from backend technologies', () => {
		expect(getCategories(['java', 'spring-boot'])).toEqual(['backend'])
	})
	it('deduces both categories for a fullstack project', () => {
		expect(getCategories(['java', 'react'])).toEqual(['frontend', 'backend'])
	})
	it('returns no category for technologies used on both sides or tooling', () => {
		expect(getCategories(['javascript'])).toEqual([])
	})

	it('never throws', () => {
		expect(() => getCategories(['react', 'unknown-technology'])).not.toThrow()
	})
})
