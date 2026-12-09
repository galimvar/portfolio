import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** How long the hook keeps the section in place after the jump, in milliseconds. */
export const SETTLE_DURATION = 1500

/** What the visitor does to scroll by themselves: from then on, the page is theirs. */
const VISITOR_SCROLLS = ['wheel', 'touchmove', 'keydown']

/**
 * React Router changes the URL hash (/#projets) without scrolling to it.
 * This hook scrolls to the matching element, or to the top on a new page.
 *
 * It also does the other half of a real anchor's job (#104): the keyboard's starting point
 * moves to the section, so the next Tab continues from there, and a screen reader reads it.
 * The sections can take the focus without being in the Tab order (tabIndex={-1}, Home.jsx).
 *
 * Then it keeps the section in place while the page settles (#106): content that arrives
 * later (the projects, a font) pushes the sections below it down. Firefox follows the
 * section by itself (scroll anchoring), Chrome and Safari do not.
 */
export function useScrollToHash() {
	const { pathname, hash } = useLocation()

	useEffect(() => {
		if (!hash) {
			window.scrollTo(0, 0)
			return
		}
		const target = document.getElementById(decodeURIComponent(hash.slice(1)))
		target?.scrollIntoView()

		if (target === null) return
		target.focus({ preventScroll: true })

		// Keep the target in place while the page settles: each time the page changes size,
		// scroll back to it
		const observer = new ResizeObserver(() => target?.scrollIntoView())
		// <body> holds every section: it grows whenever content arrives late
		observer.observe(document.body)

		// Stops everything: the observer and the listeners below
		function stop() {
			observer.disconnect()
			for (const type of VISITOR_SCROLLS) {
				window.removeEventListener(type, stop)
			}
		}

		// By then the page has settled
		const timer = setTimeout(() => stop(), SETTLE_DURATION)

		// The visitor scrolls by themselves: the page is theirs. Not the 'scroll' event,
		// which our own scrollIntoView() fires too
		for (const type of VISITOR_SCROLLS) {
			window.addEventListener(type, stop, { passive: true })
		}

		// Another link (new hash), another page, or unmount
		return () => {
			stop()
			clearTimeout(timer)
		}
	}, [pathname, hash])
}
