import { useEffect, useState } from 'react'

/**
 * Whether a CSS media query matches the screen, kept up to date: when the window is resized
 * or the phone turned, the component renders again with the new answer.
 *
 * useMediaQuery('(max-width: 40rem)') is true on a phone, false on a computer.
 *
 * @param {string} query - a media query, as in CSS
 * @returns {boolean}
 */
export function useMediaQuery(query) {
	const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

	useEffect(() => {
		const list = window.matchMedia(query)
		function onChange(event) {
			setMatches(event.matches)
		}
		list.addEventListener('change', onChange)
		return () => list.removeEventListener('change', onChange)
	}, [query])

	return matches
}
