import { useEffect, useMemo, useReducer } from 'react'
import { TOUR_INITIAL_STATE, tourReducer } from './tour'

const STORAGE_KEY = 'visite-guidee'

/** A tour already finished, declined or skipped is never offered again */
function loadTourState() {
	try {
		if (localStorage.getItem(STORAGE_KEY) === 'done') return { status: 'done' }
	} catch {}
	return TOUR_INITIAL_STATE
}

function saveTourState(state) {
	try {
		if (state.status === 'done') localStorage.setItem(STORAGE_KEY, 'done')
		if (state.status === 'idle') localStorage.removeItem(STORAGE_KEY)
	} catch {}
}

/**
 * The guided tour of Galimvar: its state, and the actions the interface can send.
 *
 * useReducer keeps the state and hands each action to tourReducer, which computes the next
 * state. Only "done" is remembered: a visitor who comes back is not asked again.
 *
 * @param {boolean} isAdventure - the tour only exists in adventure mode
 */
export function useTour(isAdventure) {
	const [state, dispatch] = useReducer(tourReducer, undefined, loadTourState)

	// First visit in adventure mode (or after "Recommencer l'aventure"): Galimvar offers the tour
	useEffect(() => {
		if (isAdventure && state.status === 'idle') dispatch({ type: 'offer' })
	}, [isAdventure, state.status])

	useEffect(() => {
		saveTourState(state)
	}, [state])

	// One function per action, stable from one render to the next
	const actions = useMemo(
		() => ({
			accept: () => dispatch({ type: 'accept' }),
			decline: () => dispatch({ type: 'decline' }),
			next: () => dispatch({ type: 'next' }),
			previous: () => dispatch({ type: 'previous' }),
			skip: () => dispatch({ type: 'skip' }),
			replay: () => dispatch({ type: 'replay' }),
			reset: () => dispatch({ type: 'reset' }),
		}),
		[],
	)

	return { state, ...actions }
}
