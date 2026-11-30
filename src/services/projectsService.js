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
