import { SECRET_OBJECT_IDS } from '../content/secretObjects'

const STORAGE_KEY = 'objets-trouves'

/**
 * Adds a won object to the found ones, and tells whether it completes the collection.
 *
 * @param {string[]} found - the objects already found
 * @param {string} objectId - the object just won
 * @returns {{ found: string[], celebrate: boolean }} the found objects (each once, in the
 *   order of SECRET_OBJECT_IDS), and true only when THIS object completes the three
 */
export function findSecretObject(found, objectId) {
	if (!SECRET_OBJECT_IDS.includes(objectId) || found.includes(objectId))
		return { found, celebrate: false }
	const next = SECRET_OBJECT_IDS.filter((id) => id === objectId || found.includes(id))
	return { found: next, celebrate: next.length === SECRET_OBJECT_IDS.length }
}

/** @returns {string[]} the objects found during a previous visit, or none */
export function loadFoundObjects() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
		if (Array.isArray(saved)) return SECRET_OBJECT_IDS.filter((id) => saved.includes(id))
	} catch {}
	return []
}

/** Remembers the found objects for the next visit (silently, if storage is unavailable) */
export function saveFoundObjects(found) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
	} catch {}
}
