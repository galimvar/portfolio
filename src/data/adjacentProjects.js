/**
 * The projects before and after a project, in display order: the "Projet précédent / suivant"
 * links at the bottom of a project page (docs/design.md, "Page projet").
 *
 * @param {object[]} projects - in display order
 * @param {string} slug - the project being read
 * @returns {{ previous: object | null, next: object | null }} null when there is no such project
 */
export function getAdjacentProjects(projects, slug) {
	const index = projects.findIndex((projet) => projet.slug === slug)

	if (index === -1 || projects.length === 1) return { previous: null, next: null }
	const lastIndex = projects.length - 1
	const previous = index === 0 ? projects[lastIndex] : projects[index - 1]
	const next = index === lastIndex ? projects[0] : projects[index + 1]

	return { previous, next }
}
