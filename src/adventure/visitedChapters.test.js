import {
	addVisitedChapter,
	getChapterState,
	loadVisitedChapters,
	saveVisitedChapters,
} from './visitedChapters'

// Red until the TODO(human) of addVisitedChapter is written
describe('addVisitedChapter', () => {
	it('adds the chapter being read', () => {
		expect(addVisitedChapter([], 'profil')).toEqual(['profil'])
	})

	it('keeps the page order, whatever the reading order', () => {
		// Read Projets first, then Accueil: the map still goes from the inn onwards
		expect(addVisitedChapter(['projets'], 'accueil')).toEqual(['accueil', 'projets'])
	})

	it('never lists a chapter twice', () => {
		expect(addVisitedChapter(['accueil', 'profil'], 'profil')).toEqual(['accueil', 'profil'])
	})

	it('changes nothing when no section is visible, or for an unknown id', () => {
		expect(addVisitedChapter(['accueil'], null)).toEqual(['accueil'])
		expect(addVisitedChapter(['accueil'], 'grenier')).toEqual(['accueil'])
	})

	it('does not modify the array it receives', () => {
		const visited = ['accueil']
		addVisitedChapter(visited, 'profil')
		expect(visited).toEqual(['accueil'])
	})
})

describe('getChapterState', () => {
	it('tells the current, visited and coming chapters apart', () => {
		const visited = ['accueil', 'profil']
		expect(getChapterState('profil', visited, 'profil')).toBe('current')
		expect(getChapterState('accueil', visited, 'profil')).toBe('visited')
		expect(getChapterState('faq', visited, 'profil')).toBe('ahead')
	})
})

describe('visited chapters storage', () => {
	beforeEach(() => localStorage.clear())

	it('remembers the visited chapters for the next visit', () => {
		saveVisitedChapters(['accueil', 'profil'])
		expect(loadVisitedChapters()).toEqual(['accueil', 'profil'])
	})

	it('starts with no chapter when nothing was saved', () => {
		expect(loadVisitedChapters()).toEqual([])
	})

	it('ignores a broken or foreign value', () => {
		localStorage.setItem('chapitres-parcourus', '{oops')
		expect(loadVisitedChapters()).toEqual([])
		localStorage.setItem('chapitres-parcourus', JSON.stringify(['profil', 'grenier', 42]))
		expect(loadVisitedChapters()).toEqual(['profil'])
	})
})
