import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'
import { triggerResizeEverywhere } from '../test/resizeObserver'
import { SETTLE_DURATION } from './useScrollToHash'

// A link to a section (/#projets) must do what a real anchor does: scroll AND move the
// keyboard's starting point there (#104). Otherwise the next Tab goes back to the header.
describe('useScrollToHash', () => {
	beforeEach(() => {
		localStorage.clear()
		localStorage.setItem('mode', 'direct')
	})

	it('gives the focus to the section a link leads to', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const nav = screen.getByRole('navigation', { name: 'Navigation principale' })

		await user.click(within(nav).getByRole('link', { name: 'Projets' }))

		expect(screen.getByRole('region', { name: 'Projets' })).toHaveFocus()
	})

	it('scrolls there itself: the focus does not scroll a second time', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const projects = screen.getByRole('region', { name: 'Projets' })
		const focus = vi.spyOn(projects, 'focus')
		const nav = screen.getByRole('navigation', { name: 'Navigation principale' })

		await user.click(within(nav).getByRole('link', { name: 'Projets' }))

		expect(focus).toHaveBeenCalledWith({ preventScroll: true })
	})

	it('leaves the focus alone on a page without a section to reach', () => {
		renderApp('/')
		expect(document.body).toHaveFocus()
	})
})

// Arriving from another site on /#contact: the projects load a moment after the first
// scroll and push every later section down (#106). Firefox follows the section by itself
// (scroll anchoring), Chrome and Safari do not: the hook keeps it in place.
/**
 * A fresh record of the element's own scrolls. Not vi.spyOn: it would wrap the mock
 * setup.js puts on Element.prototype, and inherit the scrolls made during the render.
 */
function watchScrolls(element) {
	element.scrollIntoView = vi.fn()
	return element.scrollIntoView
}

describe('useScrollToHash, while the page settles', () => {
	beforeEach(() => {
		localStorage.clear()
		localStorage.setItem('mode', 'direct')
	})

	afterEach(() => vi.useRealTimers())

	it('scrolls back to the section each time the page changes size', () => {
		renderApp('/#faq')
		const faq = screen.getByRole('region', { name: 'FAQ' })
		const scroll = watchScrolls(faq)

		triggerResizeEverywhere()

		expect(scroll).toHaveBeenCalled()
	})

	it.each(['wheel', 'touchmove', 'keydown'])(
		'lets the visitor take over as soon as they move (%s)',
		(type) => {
			renderApp('/#faq')
			const faq = screen.getByRole('region', { name: 'FAQ' })
			const scroll = watchScrolls(faq)

			window.dispatchEvent(new Event(type))
			triggerResizeEverywhere()

			expect(scroll).not.toHaveBeenCalled()
		},
	)

	it('stops on its own once the page had time to settle', () => {
		vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
		renderApp('/#faq')
		const faq = screen.getByRole('region', { name: 'FAQ' })
		const scroll = watchScrolls(faq)

		vi.advanceTimersByTime(SETTLE_DURATION)
		triggerResizeEverywhere()

		expect(scroll).not.toHaveBeenCalled()
	})

	it('does not follow the old section after a new link', async () => {
		const user = userEvent.setup()
		renderApp('/#faq')
		const faq = screen.getByRole('region', { name: 'FAQ' })
		const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
		await user.click(within(nav).getByRole('link', { name: 'Profil' }))
		const scroll = watchScrolls(faq)

		triggerResizeEverywhere()

		expect(scroll).not.toHaveBeenCalled()
	})
})
