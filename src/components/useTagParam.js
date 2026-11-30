import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { isFilterTag } from '../data/filterProjects'

/**
 * The active project filter, stored in the URL: /?tag=backend#projets
 * A filtered list can be shared as a link, and survives a reload.
 *
 * @returns {[string | null, (tag: string | null) => void]} like useState: [activeTag, setActiveTag]
 */
export function useTagParam() {
	const [searchParams] = useSearchParams()
	const navigate = useNavigate()
	const { hash } = useLocation()

	// Reading: computed at every render from the URL, nothing is written here.
	// get() gives 'java', 'whatever' typed by hand, or null when the URL has no tag:
	// only a known filter is kept, anything else means "Tous".
	const tagInUrl = searchParams.get('tag')
	const activeTag = isFilterTag(tagInUrl) ? tagInUrl : null

	// Writing: only called on a click, never during the render.
	function setActiveTag(tag) {
		// A copy: the searchParams object belongs to React Router, we never modify it
		const nextParams = new URLSearchParams(searchParams)

		if (tag === null) {
			// "Tous": no tag at all in the URL, rather than ?tag=null
			nextParams.delete('tag')
		} else {
			nextParams.set('tag', tag)
		}

		navigate(
			// Keeps the #section: without it, useScrollToHash would jump back to the top
			{ search: nextParams.toString(), hash },
			// Replaces the history entry: the Back button leaves the page, it does not undo filters
			{ replace: true },
		)
	}

	return [activeTag, setActiveTag]
}
