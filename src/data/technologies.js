/**
 * Every technology a project can use.
 *
 * `category` is the side of the application the technology belongs to.
 * It is null for technologies used on both sides or for tooling (JavaScript, Docker, tests):
 * they never make a project "frontend" or "backend" on their own.
 */
export const TECHNOLOGIES = {
	'html-css': { label: 'HTML/CSS', category: 'frontend' },
	javascript: { label: 'JavaScript', category: null },
	react: { label: 'React', category: 'frontend' },
	tailwind: { label: 'Tailwind CSS', category: 'frontend' },
	daisyui: { label: 'DaisyUI', category: 'frontend' },
	node: { label: 'Node.js', category: 'backend' },
	express: { label: 'Express', category: 'backend' },
	java: { label: 'Java', category: 'backend' },
	'spring-boot': { label: 'Spring Boot', category: 'backend' },
	sql: { label: 'SQL', category: 'backend' },
	docker: { label: 'Docker', category: null },
	tests: { label: 'Tests', category: null },
}

export const CATEGORIES = {
	frontend: { label: 'Frontend' },
	backend: { label: 'Backend' },
}

/**
 * Categories of a project, deduced from its technologies (decision: docs/design.md, "Contenus").
 *
 * @param {string[]} technologyIds - keys of TECHNOLOGIES, e.g. ['react', 'express']
 * @returns {string[]} keys of CATEGORIES, e.g. ['frontend', 'backend']
 */
export function getCategories(technologyIds) {
	const foundCategories = new Set()

	for (const id of technologyIds) {
		const category = TECHNOLOGIES[id]?.category
		if (category) {
			foundCategories.add(category)
		}
	}

	return Object.keys(CATEGORIES).filter((categoryKey) => foundCategories.has(categoryKey))
}
