import { useEffect } from 'react'

const VARIABLE = '--header-height'

/**
 * Writes the sticky header's real height into --header-height, on <html> (#106).
 * tokens.css derives --header-offset from it: the room kept above a section title
 * when jumping to it. A fixed value was wrong as soon as the header wrapped onto two
 * rows (the adventure's chapter names, on a laptop screen).
 *
 * A CSS variable rather than React state: the height changes nothing in the React tree,
 * and the browser only measures when the size really changes (ResizeObserver).
 *
 * @param {import('react').RefObject<HTMLElement>} headerRef
 */
export function useHeaderHeight(headerRef) {
	useEffect(() => {
		const header = headerRef.current
		const root = document.documentElement

		const observer = new ResizeObserver(([entry]) => {
			// On a phone, the open menu stretches the header over the page. It closes as soon as
			// a link is followed: keep the height of the closed header, the one the page lands under
			if (header.dataset.menuOpen === 'true') return
			const height = entry.borderBoxSize[0].blockSize
			root.style.setProperty(VARIABLE, `${height}px`)
		})
		observer.observe(header)

		return () => {
			observer.disconnect()
			// Back to the fallback of tokens.css
			root.style.removeProperty(VARIABLE)
		}
	}, [headerRef])
}
