import { useEffect, useState } from 'react'
import { isAtPageBottom } from './pageBottom'

/**
 * Tracks which page section is currently being read.
 *
 * @param {string[]} sectionIds - ids of the observed sections, in page order.
 *   Must be a stable reference (defined outside the component), otherwise
 *   the effect would restart on every render.
 * @returns {string | null} id of the active section, or null if none is visible
 */
export function useActiveSection(sectionIds) {
	const [activeId, setActiveId] = useState(null)

	useEffect(() => {
		const options = {
			rootMargin: '-30% 0px -40%',
			threshold: 0,
		}
		const elements = sectionIds
			.map((id) => document.getElementById(id))
			.filter((element) => element !== null)

		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					setActiveId(entry.target.id)
				}
			}
		}, options)

		elements.forEach((element) => {
			observer.observe(element)
		})

		// The last section may be too short to ever reach the band (issue #11):
		// at the very bottom of the page, it becomes the active one
		const lastSection = elements.at(-1)
		const handleScroll = () => {
			const atBottom = isAtPageBottom(
				window.scrollY,
				window.innerHeight,
				document.documentElement.scrollHeight,
			)
			if (lastSection && atBottom) {
				setActiveId(lastSection.id)
			}
		}
		// passive: tells the browser we never cancel the scroll, so it can scroll without waiting
		window.addEventListener('scroll', handleScroll, { passive: true })
		// A page that fits on the screen never scrolls: check once on arrival
		handleScroll()

		return () => {
			observer.disconnect()
			window.removeEventListener('scroll', handleScroll)
		}
	}, [sectionIds])

	return activeId
}
