import { MODES } from './modes'
import { loadSavedMode, saveMode } from './modeStorage'

describe('modeStorage', () => {
	beforeEach(() => localStorage.clear())
	afterEach(() => vi.restoreAllMocks())

	it('finds no choice on a first visit', () => {
		expect(loadSavedMode()).toBeNull()
	})

	it('returns the mode saved during a previous visit', () => {
		saveMode('direct')
		expect(loadSavedMode()).toBe(MODES.DIRECT)
	})

	it('takes a saved value that is not a mode for no choice', () => {
		localStorage.setItem('mode', 'banana')
		expect(loadSavedMode()).toBeNull()
	})

	it('finds no choice when storage is unavailable', () => {
		vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
			throw new Error('blocked')
		})
		expect(loadSavedMode()).toBeNull()
	})

	it('never throws, whatever the environment', () => {
		vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
			throw new Error('blocked')
		})
		expect(() => saveMode('direct')).not.toThrow()
	})
})
