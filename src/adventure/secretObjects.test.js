import { findSecretObject, loadFoundObjects, saveFoundObjects } from './secretObjects'

// Red until the TODO(human) of findSecretObject is written
describe('findSecretObject', () => {
	it('adds the object just won', () => {
		expect(findSecretObject([], 'cube')).toEqual({ found: ['cube'], celebrate: false })
	})

	it('keeps the order of the collection, whatever the order of the finds', () => {
		expect(findSecretObject(['cube'], 'luth')).toEqual({
			found: ['luth', 'cube'],
			celebrate: false,
		})
	})

	it('celebrates when the third object completes the collection', () => {
		expect(findSecretObject(['luth', 'cube'], 'champignon')).toEqual({
			found: ['luth', 'champignon', 'cube'],
			celebrate: true,
		})
	})

	it('does not celebrate twice: winning an object already found changes nothing', () => {
		const all = ['luth', 'champignon', 'cube']
		expect(findSecretObject(all, 'cube')).toEqual({ found: all, celebrate: false })
	})

	it('ignores an unknown object', () => {
		expect(findSecretObject(['luth'], 'grimoire')).toEqual({
			found: ['luth'],
			celebrate: false,
		})
	})

	it('does not modify the list it receives', () => {
		const found = ['luth']
		findSecretObject(found, 'cube')
		expect(found).toEqual(['luth'])
	})
})

describe('found objects storage', () => {
	beforeEach(() => localStorage.clear())

	it('remembers the found objects for the next visit', () => {
		saveFoundObjects(['luth'])
		expect(loadFoundObjects()).toEqual(['luth'])
	})

	it('ignores a broken or foreign value', () => {
		localStorage.setItem('objets-trouves', 'oops')
		expect(loadFoundObjects()).toEqual([])
		localStorage.setItem('objets-trouves', JSON.stringify(['cube', 'grimoire']))
		expect(loadFoundObjects()).toEqual(['cube'])
	})
})
