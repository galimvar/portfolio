import { CATEGORIES, getCategories, TECHNOLOGIES } from './technologies'

/**
 * Is this value a filter the visitor can pick? A key of CATEGORIES or of TECHNOLOGIES.
 * Useful for values coming from outside, like the URL: anyone can type ?tag=whatever.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
export function isFilterTag(value) {
	return Object.hasOwn(CATEGORIES, value) || Object.hasOwn(TECHNOLOGIES, value)
}

/**
 * The projects matching the active filter (docs/design.md, "Filtres": one filter at a time).
 *
 * @param {object[]} projects - in display order
 * @param {string | null} tag - null for "Tous", else a key of CATEGORIES or of TECHNOLOGIES
 * @returns {object[]} the matching projects, in the same order
 */
export function filterProjects(projects, tag) {
	if (tag === null) {
		return [...projects]
	}

	return projects.filter(
		(project) =>
			getCategories(project.technologies).includes(tag) || project.technologies.includes(tag),
	)
}
