import { useCallback, useEffect, useState } from 'react'
import {
	addVisitedChapter,
	clearVisitedChapters,
	loadVisitedChapters,
	saveVisitedChapters,
} from './visitedChapters'

/**
 * The chapters the visitor has read, remembered from one visit to the next.
 *
 * @param {string | null} activeSectionId - the section being read (useActiveSection)
 * @returns {[string[], () => void]} visited chapter ids in page order, and a function
 *   that forgets them all ("Recommencer l'aventure")
 */
export function useVisitedChapters(activeSectionId) {
	// Lazy initializer: the storage is read once, on the first render
	const [visited, setVisited] = useState(() =>
		addVisitedChapter(loadVisitedChapters(), activeSectionId),
	)
	const [lastSectionId, setLastSectionId] = useState(activeSectionId)

	// A new section on screen: one more chapter read. Adjusting state during render when a
	// prop changes is React's documented pattern ("Storing information from previous
	// renders"): no effect, so no extra render with a stale list on screen.
	if (activeSectionId !== lastSectionId) {
		setLastSectionId(activeSectionId)
		setVisited(addVisitedChapter(visited, activeSectionId))
	}

	// Storage is the outside world: an effect is the right place to write to it
	useEffect(() => {
		saveVisitedChapters(visited)
	}, [visited])

	const reset = useCallback(() => {
		clearVisitedChapters()
		setVisited([])
		// The next section on screen counts again, even if it is the one being read now
		setLastSectionId(null)
	}, [])

	return [visited, reset]
}
