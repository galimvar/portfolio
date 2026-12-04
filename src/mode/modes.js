export const MODES = Object.freeze({
	ADVENTURE: 'aventure',
	DIRECT: 'direct',
})

/**
 * Mode shown until the visitor chooses one (docs/design.md, "Écran d'ouverture"): the
 * whole page in direct access, behind the opening screen. It is also what search engine
 * robots see, since they never click.
 */
export const DEFAULT_MODE = MODES.DIRECT

export function isValidMode(value) {
	return Object.values(MODES).includes(value)
}
