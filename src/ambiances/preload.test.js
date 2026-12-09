import { FIRST_PAINTING, paintingToPreload, preloadPainting } from './preload'

const adventure = (pathname, hash = '') => paintingToPreload({ isAdventure: true, pathname, hash })

describe('paintingToPreload', () => {
	it('preloads nothing in direct access: there is no decor', () => {
		expect(paintingToPreload({ isAdventure: false, pathname: '/', hash: '' })).toBeNull()
		expect(paintingToPreload({ isAdventure: false, pathname: '/', hash: '#faq' })).toBeNull()
	})

	it('preloads the inn on arriving at the home page: the page opens on it', () => {
		expect(adventure('/')).toBe(FIRST_PAINTING.inn)
	})

	it('preloads the painting of the chapter the address leads to', () => {
		expect(adventure('/', '#competences')).toBe(FIRST_PAINTING.tower)
		expect(adventure('/', '#faq')).toBe(FIRST_PAINTING.oracle)
	})

	it('preloads the night of the village gate: the dawn comes later', () => {
		expect(adventure('/', '#contact')).toBe(FIRST_PAINTING.sunrise)
	})

	it('preloads nothing when the decor has no painting', () => {
		// Not a chapter: the starry night, drawn in CSS
		expect(adventure('/', '#nulle-part')).toBeNull()
		// A project's page: no chapter is being read, the starry night again
		expect(adventure('/projets/adalgo')).toBeNull()
	})
})

describe('preloadPainting', () => {
	afterEach(() =>
		document.head.querySelectorAll('link[rel="preload"]').forEach((link) => link.remove()),
	)

	it('asks the browser for the picture, with a high priority', () => {
		preloadPainting('/ambiances/inn/tavern.webp')

		const link = document.head.querySelector('link[rel="preload"]')
		expect(link).toHaveAttribute('as', 'image')
		expect(link).toHaveAttribute('href', '/ambiances/inn/tavern.webp')
		expect(link).toHaveAttribute('fetchpriority', 'high')
	})

	it('does nothing without a picture', () => {
		preloadPainting(null)

		expect(document.head.querySelector('link[rel="preload"]')).toBeNull()
	})
})
