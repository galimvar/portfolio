import { TOUR_STEPS } from '../content/galimvarLines'

/**
 * The guided tour as a state machine (docs/design.md, "Galimvar"):
 *
 *   idle ──offer──▶ offered ──accept──▶ running (step 0, 1, … last) ──next on the last──▶ done
 *                      │                    │
 *                      └──decline──▶ done ◀─┘ skip
 *
 * The states, one of:
 *   { status: 'idle' }                     never offered yet
 *   { status: 'offered' }                  Galimvar asks "je te fais visiter ?"
 *   { status: 'running', step: number }    showing TOUR_STEPS[step]
 *   { status: 'done' }                     finished, declined or skipped: never offered again
 */
export const TOUR_INITIAL_STATE = { status: 'idle' }

/** Index of the last step */
export const LAST_STEP = TOUR_STEPS.length - 1

/**
 * Computes the next state of the tour from the current one and an action.
 *
 * @param {{ status: string, step?: number }} state - the current state (see above)
 * @param {{ type: 'offer' | 'accept' | 'decline' | 'next' | 'previous' | 'skip' | 'replay' | 'reset' }} action
 * @returns {{ status: string, step?: number }} the next state
 */
export function tourReducer(state, action) {
	switch (action.type) {
		case 'offer':
			// Seulement si la visite n'a jamais été proposée ; sinon, on ne change rien
			return state.status === 'idle' ? { status: 'offered' } : state

		case 'next':
			// Pas en cours de visite : on ne change rien
			if (state.status !== 'running') return state
			// À la dernière étape, la visite se termine ; sinon, on passe à l'étape suivante
			return state.step === LAST_STEP
				? { status: 'done' }
				: { ...state, step: state.step + 1 }

		case 'accept':
			return state.status === 'offered' ? { status: 'running', step: 0 } : state

		case 'decline':
			return state.status === 'offered' ? { status: 'done' } : state

		case 'previous':
			return state.status === 'running' && state.step > 0
				? { ...state, step: state.step - 1 }
				: state

		case 'skip':
			return state.status === 'running' || state.status === 'offered'
				? { status: 'done' }
				: state

		case 'replay':
			return { status: 'running', step: 0 }

		case 'reset':
			return { status: 'idle' }

		default:
			return state
	}
}
