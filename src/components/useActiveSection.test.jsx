import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { activeObserverCount, triggerIntersection } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'
import { scrollPage, setPageMetrics } from '../test/scroll'
import { useActiveSection } from './useActiveSection'

/*
 * How these tests work
 * --------------------
 * In a real browser, IntersectionObserver watches the page while the user scrolls,
 * and calls our callback with "entries": one per section whose visibility CHANGED.
 *
 * jsdom (the fake browser used by Vitest) has no screen and no layout, so nothing
 * would ever be reported. src/test/setup.js replaces IntersectionObserver with a fake,
 * and `triggerIntersection` lets us play the browser's role:
 *
 *   triggerIntersection([{ id: 'projets', isIntersecting: true }])
 *   // = "the browser reports that #projets just ENTERED the observed band"
 *
 * Each test then reads the hook's result, displayed in <p data-testid="active">.
 */

const IDS = ['profil', 'projets', 'contact']

/** Minimal page: the observed sections, plus a paragraph showing the active id. */
function TestPage({ ids = IDS, hiddenIds = [] }) {
	const activeId = useActiveSection(ids)
	return (
		<>
			<p data-testid="active">{activeId ?? 'none'}</p>
			{/* Only the sections of IDS exist in the page, whatever `ids` contains */}
			{IDS.map((id) => (
				<section key={id} id={id} hidden={hiddenIds.includes(id)} />
			))}
		</>
	)
}

/** Reads the id currently displayed as active. */
const activeText = () => screen.getByTestId('active').textContent

describe('useActiveSection', () => {
	it('has no active section before any intersection', () => {
		render(<TestPage />)
		expect(activeText()).toBe('none')
	})

	it('marks a section as active when it enters the zone', () => {
		render(<TestPage />)

		triggerIntersection([{ id: 'projets', isIntersecting: true }])

		expect(activeText()).toBe('projets')
	})

	it('picks the entering section when another one leaves at the same time', () => {
		// Scrolling down: #profil leaves the band while #projets enters it.
		// The browser reports BOTH changes in a single callback call.
		render(<TestPage />)
		triggerIntersection([{ id: 'profil', isIntersecting: true }])

		triggerIntersection([
			{ id: 'profil', isIntersecting: false },
			{ id: 'projets', isIntersecting: true },
		])

		expect(activeText()).toBe('projets')
	})

	it('keeps the last active section when it leaves and nothing enters yet', () => {
		// Between two sections, the band can be empty for a moment.
		// Resetting to "none" would make the underline blink: we keep the last one.
		render(<TestPage />)
		triggerIntersection([{ id: 'projets', isIntersecting: true }])

		triggerIntersection([{ id: 'projets', isIntersecting: false }])

		expect(activeText()).toBe('projets')
	})

	it('follows the visitor when scrolling back up', () => {
		render(<TestPage />)
		triggerIntersection([{ id: 'contact', isIntersecting: true }])

		triggerIntersection([
			{ id: 'contact', isIntersecting: false },
			{ id: 'profil', isIntersecting: true },
		])

		expect(activeText()).toBe('profil')
	})

	it('comes back to the section still in the band when the newest one leaves it', () => {
		// Slow scroll, with small back-and-forth movements (trackpad): the band (30% to 60%
		// of the screen) often holds the end of one section AND the start of the next.
		// #profil is in the band, #projets enters it: #projets is active. The visitor scrolls
		// back up a little: #projets leaves, #profil never left, so the browser reports
		// nothing about it. The section being read is #profil again.
		render(<TestPage />)
		triggerIntersection([{ id: 'profil', isIntersecting: true }])
		triggerIntersection([{ id: 'projets', isIntersecting: true }])

		triggerIntersection([{ id: 'projets', isIntersecting: false }])

		expect(activeText()).toBe('profil')
	})

	it('ignores ids that have no matching section in the page', () => {
		// Same situation as the header on /projets/:slug, where home sections don't exist.
		// The fake observer throws on observe(null), like real browsers: rendering must not crash.
		render(<TestPage ids={['profil', 'absent-section']} />)

		triggerIntersection([{ id: 'profil', isIntersecting: true }])

		expect(activeText()).toBe('profil')
	})

	describe('at the bottom of the page (issue #11)', () => {
		it('activates the last section, even if it never reached the band', () => {
			render(<TestPage />)
			triggerIntersection([{ id: 'projets', isIntersecting: true }])

			scrollPage({ scrollTop: 2200, viewportHeight: 800, pageHeight: 3000 })

			expect(activeText()).toBe('contact')
		})

		it('activates the last section shown, when the next ones are hidden (#80)', () => {
			// In the adventure, the chapters not discovered yet are in the page, hidden
			render(<TestPage hiddenIds={['contact']} />)
			triggerIntersection([{ id: 'profil', isIntersecting: true }])

			scrollPage({ scrollTop: 2200, viewportHeight: 800, pageHeight: 3000 })

			expect(activeText()).toBe('projets')
		})

		it('keeps the observed section while the bottom is not reached', () => {
			render(<TestPage />)
			triggerIntersection([{ id: 'projets', isIntersecting: true }])

			scrollPage({ scrollTop: 1500, viewportHeight: 800, pageHeight: 3000 })

			expect(activeText()).toBe('projets')
		})

		it('follows the observer again when the visitor scrolls back up', () => {
			render(<TestPage />)
			scrollPage({ scrollTop: 2200, viewportHeight: 800, pageHeight: 3000 })

			triggerIntersection([{ id: 'profil', isIntersecting: true }])

			expect(activeText()).toBe('profil')
		})

		it('gives the band back to the observed section when leaving the bottom', () => {
			// At the bottom, #contact is forced active. Scrolling back up a little, #projets is
			// still in the band: it entered long ago, so the browser reports nothing new.
			render(<TestPage />)
			triggerIntersection([{ id: 'projets', isIntersecting: true }])
			scrollPage({ scrollTop: 2200, viewportHeight: 800, pageHeight: 3000 })

			scrollPage({ scrollTop: 2100, viewportHeight: 800, pageHeight: 3000 })

			expect(activeText()).toBe('projets')
		})

		it('activates the last section on arrival when the whole page fits on the screen', () => {
			// Nothing to scroll, so no scroll event: the hook must check once when it starts
			setPageMetrics({ scrollTop: 0, viewportHeight: 1200, pageHeight: 1200 })

			render(<TestPage />)

			expect(activeText()).toBe('contact')
		})

		it('stops listening to the scroll when the component unmounts', () => {
			// Same leak as a forgotten disconnect(): a listener left on window after unmount
			const removeListener = vi.spyOn(window, 'removeEventListener')
			const { unmount } = render(<TestPage />)

			unmount()

			expect(removeListener).toHaveBeenCalledWith('scroll', expect.any(Function))
			removeListener.mockRestore()
		})
	})

	it('disconnects the observer when the component unmounts', () => {
		// Without cleanup, every mount would leave an observer alive, watching
		// sections that no longer exist (a memory leak).
		const { unmount } = render(<TestPage />)
		expect(activeObserverCount()).toBe(1)

		unmount()

		expect(activeObserverCount()).toBe(0)
	})
})

// #122: in the adventure, after a project page and back, the decor and the active link froze.
// Leaving the home page unmounts its sections; coming back creates new ones, that the
// observer of Layout (which stays on screen) must watch instead of the old ones.
describe('useActiveSection, after a round trip through a project page', () => {
	beforeEach(() => {
		localStorage.clear()
		localStorage.setItem('mode', 'direct')
	})

	it('follows the reading again once back on the home page', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const [projectLink] = await screen.findAllByRole('link', { name: /^Voir le projet/ })

		await user.click(projectLink)
		const [backLink] = await screen.findAllByRole('link', { name: 'Retour aux projets' })
		await user.click(backLink)
		triggerIntersection([{ id: 'faq', isIntersecting: true }])

		const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
		expect(within(nav).getByRole('link', { name: 'FAQ' })).toHaveAttribute(
			'aria-current',
			'location',
		)
	})
})
