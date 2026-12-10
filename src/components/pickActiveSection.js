/**
 * Picks the section being read, among the sections currently inside the observed band
 * of useActiveSection (30% to 60% of the screen).
 *
 * @param {string[]} sectionIds - ids of all observed sections, in page order
 * @param {Set<string>} inBand - ids of the sections currently inside the band
 * @returns {string | null} id of the section being read, or null if the band is empty
 * @example pickActiveSection(['profil', 'projets', 'contact'], new Set(['projets'])) // 'projets'
 */
export function pickActiveSection(sectionIds, inBand) {
	const visible = []
	sectionIds.forEach((section) => {
		if (inBand.has(section)) visible.push(section)
	})
	if (visible.length === 0) return null
	return visible.at(-1)
}
