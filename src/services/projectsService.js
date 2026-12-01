import { getAdjacentProjects } from '../data/adjacentProjects'
import { PROJECTS } from '../data/projects'

/*
 * The only entry point to projects data.
 * Components never import PROJECTS directly: when the data moves to an Express API,
 * only this file changes (a fetch('/api/projects')), and every function already
 * returns a Promise, like a network call would.
 */

/** @returns {Promise<object[]>} every project, in display order */
export async function getProjects() {
	// A copy, so a component can never modify the shared data by mistake
	return PROJECTS.map((project) => ({ ...project }))
}

/**
 * @param {string} slug
 * @returns {Promise<object | null>} the project, or null if no project has this slug
 */
export async function getProjectBySlug(slug) {
	const project = PROJECTS.find((candidate) => candidate.slug === slug)
	return project ? { ...project } : null
}

/**
 * Everything a project page needs, in one call: the project and its neighbours.
 *
 * @param {string} slug
 * @returns {Promise<{ project: object, previous: object | null, next: object | null } | null>}
 *   null if no project has this slug. The neighbours only carry what a link needs.
 */
export async function getProjectPage(slug) {
	const project = await getProjectBySlug(slug)
	if (!project) {
		return null
	}
	const { previous, next } = getAdjacentProjects(PROJECTS, slug)
	return { project, previous: toLink(previous), next: toLink(next) }
}

function toLink(project) {
	return project ? { slug: project.slug, title: project.title } : null
}
