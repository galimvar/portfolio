import { isValidMode } from './modes'

const STORAGE_KEY = 'mode'

/**
 * The mode the visitor chose during a previous visit.
 *
 * @returns {'aventure' | 'direct' | null} null when they have never chosen (or the saved
 *   value is not a mode, or storage is unavailable)
 */
export function loadSavedMode() {
	try {
		const savedChoice = localStorage.getItem(STORAGE_KEY)
		if (isValidMode(savedChoice)) {
			return savedChoice
		}
	} catch {}
	return null
}

/**
 * Remembers the visitor's choice for their next visit.
 *
 * @param {'aventure' | 'direct'} mode
 */
export function saveMode(mode) {
	try {
		if (isValidMode(mode)) {
			localStorage.setItem(STORAGE_KEY, mode)
		}
	} catch {}
}
