/*
 * The addresses between the project list and a project page.
 * The active filter travels in the address (?tag=react), both ways: the visitor
 * finds the filtered list again when coming back, and can share either page.
 */

/** "?tag=react", or "" without a filter */
function tagSearch(tag) {
	return tag ? `?${new URLSearchParams({ tag })}` : ''
}

/** A project page: /projets/viassist?tag=react */
export function projectPath(slug, tag = null) {
	return `/projets/${slug}${tagSearch(tag)}`
}

/** The project list on the home page: /?tag=react#projets */
export function projectsPath(tag = null) {
	return `/${tagSearch(tag)}#projets`
}
