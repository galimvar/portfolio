/**
 * How many projects use each technology.
 *
 * countProjectsByTechnology([
 *   { technologies: ['react', 'sql'] },
 *   { technologies: ['react'] },
 * ]) is { react: 2, sql: 1 }
 *
 * A technology no project uses is simply absent: no `docker: 0`.
 *
 * @param {{ technologies: string[] }[]} projects
 * @returns {Record<string, number>} technology key → number of projects using it
 */
export function countProjectsByTechnology(projects) {
	return projects.reduce((counts, project) => {
		for (const technology of project.technologies) {
			counts[technology] = (counts[technology] ?? 0) + 1
		}
		return counts
	}, {})
}
