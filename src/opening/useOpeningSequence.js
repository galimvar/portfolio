import { useEffect, useEffectEvent, useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

/** How long the fire burns, from the click to the chapter: the CSS animations end by then */
export const BURN_DURATION = 2800

/** With reduced motion, no fire: the parchment fades away in this time */
export const CALM_DURATION = 400

/**
 * The sequence of the adventure's first scene (#18, docs/design.md "Écran d'ouverture").
 *
 *   speaking ──ignite()──> burning ──(BURN_DURATION, or CALM_DURATION)──> done, onDone()
 *      └──────────skip() (button "Passer", or Escape) at any time──────────> done, onDone()
 *
 * The component only reads `phase` and `isCalm` to choose its CSS classes, and calls
 * ignite() or skip(). It never times anything itself.
 *
 * @param {(end: { hasBurnt: boolean }) => void} onDone - the scene is over: the intro must
 *   leave the page. hasBurnt: the visitor saw the fire (lit, and not in reduced motion)
 * @returns {{ phase: 'speaking' | 'burning' | 'done', isCalm: boolean, ignite: () => void, skip: () => void }}
 */
export function useOpeningSequence(onDone) {
	const isCalm = useMediaQuery('(prefers-reduced-motion: reduce)')
	const [phase, setPhase] = useState('speaking')

	// Called by the countdown, with the latest phase and onDone: not a reason to restart it
	const endWhenBurnt = useEffectEvent(() => skip())

	// The countdown, only while the parchment burns. Leaving 'burning' (skip, or the scene
	// leaving the page) runs the cleanup: the countdown stops
	useEffect(() => {
		if (phase !== 'burning') return
		const timer = setTimeout(endWhenBurnt, isCalm ? CALM_DURATION : BURN_DURATION)
		return () => clearTimeout(timer)
	}, [phase, isCalm])

	function ignite() {
		setPhase('burning')
	}

	// Ends the scene once: 'done' stops the countdown, and refuses a second end
	function skip() {
		if (phase === 'done') return
		setPhase('done')
		onDone({ hasBurnt: phase === 'burning' && !isCalm })
	}

	return { phase, isCalm, ignite, skip }
}
