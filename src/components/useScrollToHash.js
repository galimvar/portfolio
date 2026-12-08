import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * React Router changes the URL hash (/#projets) without scrolling to it.
 * This hook scrolls to the matching element, or to the top on a new page.
 *
 * It also does the other half of a real anchor's job (#104): the keyboard's starting point
 * moves to the section, so the next Tab continues from there, and a screen reader reads it.
 * The sections can take the focus without being in the Tab order (tabIndex={-1}, Home.jsx).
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
	}, [pathname, hash])
}
