/**
 * Context line of a project card: where the project comes from and how many people built it.
 * Wording validated in docs/design.md, "Cartes de projets".
 *
 * @param {{ kind: 'school' | 'personal', teamSize: number }} context - project.context
 * @param {boolean} isAdventure - true in adventure mode: same information, role-playing words
 * @returns {string} e.g. "Projet d'école · En équipe de 4"
 */
export function getContextLabel(context, isAdventure) {
	if (isAdventure) {
		if (context.kind === 'personal') {
			return 'Quête personnelle en solo'
		} else if (context.kind === 'school') {
			if (context.teamSize > 1) {
				return 'Quête académique · Compagnie de ' + context.teamSize
			}
			return 'Quête académique en solo'
		}
	}
	if (context.kind === 'personal') {
		return 'Projet personnel'
	} else if (context.kind === 'school') {
		if (context.teamSize > 1) {
			return "Projet d'école · En équipe de " + context.teamSize
		}
		return "Projet d'école en solo"
	}
}
