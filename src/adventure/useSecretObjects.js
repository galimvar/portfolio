import { useCallback, useEffect, useState } from 'react'
import { findSecretObject, loadFoundObjects, saveFoundObjects } from './secretObjects'

/**
 * The secret objects of the adventure (docs/design.md, "Objets secrets"): which ones are
 * found, the mini-game being played, and what Galimvar says about it.
 * Kept by the Layout, which also needs reset() for "Recommencer l'aventure".
 */
export function useSecretObjects() {
	const [found, setFound] = useState(loadFoundObjects)
	// The object whose mini-game is open, or null
	const [playing, setPlaying] = useState(null)
	// What Galimvar announces: { kind: 'found', objectId } or { kind: 'complete' }, or null
	const [announcement, setAnnouncement] = useState(null)

	useEffect(() => {
		saveFoundObjects(found)
	}, [found])

	const play = useCallback((objectId) => setPlaying(objectId), [])
	const stopPlaying = useCallback(() => setPlaying(null), [])
	const dismiss = useCallback(() => setAnnouncement(null), [])

	// The mini-game is won: the object joins the collection, and Galimvar reacts
	const win = useCallback(() => {
		const result = findSecretObject(found, playing)
		setFound(result.found)
		setAnnouncement(
			result.celebrate ? { kind: 'complete' } : { kind: 'found', objectId: playing },
		)
		setPlaying(null)
	}, [found, playing])

	// "Recommencer l'aventure": every object back in its hiding place
	const reset = useCallback(() => {
		setFound([])
		setPlaying(null)
		setAnnouncement(null)
	}, [])

	return { found, playing, announcement, play, stopPlaying, win, dismiss, reset }
}
