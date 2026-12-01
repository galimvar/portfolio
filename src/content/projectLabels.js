/**
 * Text blocks of a project page, in display order, with their title in each mode
 * (docs/design.md, "Page projet"). `field` is the key of the text in the project data.
 */
export const PAGE_SECTIONS = [
	{ field: 'description', direct: 'Le projet', adventure: 'La quête' },
	{ field: 'role', direct: 'Mon rôle', adventure: 'Mon rôle dans la compagnie' },
	{ field: 'challenge', direct: 'La difficulté', adventure: "L'épreuve" },
	{ field: 'learned', direct: "Ce que j'ai appris", adventure: 'La récompense' },
]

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
