import { lazy } from 'react'

/**
 * Which ambiance each chapter uses (docs/design.md, "Ambiances").
 * Adding an ambiance = one line here + one line in AMBIANCE_COMPONENTS.
 */
export const AMBIANCE_BY_SECTION = {
	accueil: 'inn', // L'auberge
	profil: 'village', // Le village natal
	competences: 'tower', // La tour du mage
	projets: 'guild', // Le panneau de la guilde
	faq: 'oracle', // Le temple de l'oracle
	contact: 'sunrise', // La porte du village
}

/** Shown when a chapter's ambiance is not built yet, or before any chapter is active. */
export const FALLBACK_AMBIANCE = 'starryNight'

/**
 * Ambiances that exist. Each one is loaded on demand (code splitting):
 * a visitor only downloads the decor they actually reach.
 */
export const AMBIANCE_COMPONENTS = {
	inn: lazy(() => import('./Inn')),
	starryNight: lazy(() => import('./StarryNight')),
	village: lazy(() => import('./Village')),
	tower: lazy(() => import('./Tower')),
	guild: lazy(() => import('./Guild')),
	oracle: lazy(() => import('./Oracle')),
	sunrise: lazy(() => import('./Sunrise')),
}

/** Name of the ambiance to display for a section, falling back when it is not built yet. */
export function getAmbianceName(sectionId) {
	const wanted = AMBIANCE_BY_SECTION[sectionId]
	return wanted in AMBIANCE_COMPONENTS ? wanted : FALLBACK_AMBIANCE
}
