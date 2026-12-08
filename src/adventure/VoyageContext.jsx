import { createContext, Suspense, useCallback, useContext, useMemo, useState } from 'react'
import { Voyage } from './lazyAdventure'
import { useMode } from '../mode/ModeContext'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'
import { getRoute, shouldTravel } from './voyage'

const VoyageContext = createContext(null)

/**
 * Plays the voyage when the visitor chooses another chapter (docs/design.md, "Carte et voyage").
 *
 * The link still does its job at once: the page goes to the chapter behind the voyage,
 * so its decor is already there when the map fades away, and "Passer le voyage" shows it
 * straight away. The voyage never delays the content.
 *
 * @param {{ currentId: string | null, visited: string[], children: import('react').ReactNode }} props
 */
export function VoyageProvider({ currentId, visited, children }) {
	const { isAdventure } = useMode()
	const [voyage, setVoyage] = useState(null)
	// The chapter the last voyage led to: Galimvar already said its line in the voyage
	const [lastDestination, setLastDestination] = useState(null)

	// Called by every link that leads to a chapter: navigation, map, "Chapitre suivant"
	const travelTo = useCallback(
		(toId) => {
			const situation = {
				isAdventure,
				reducedMotion: prefersReducedMotion(),
				visited,
				fromId: currentId,
				toId,
			}
			if (shouldTravel(situation)) {
				setVoyage({ fromId: currentId, toId, route: getRoute(currentId, toId), visited })
				setLastDestination(toId)
			}
		},
		[isAdventure, visited, currentId],
	)

	const value = useMemo(() => ({ travelTo, lastDestination }), [travelTo, lastDestination])

	return (
		<VoyageContext.Provider value={value}>
			{children}
			{/* Adventure only, loaded on demand (lazyAdventure.js) */}
			{voyage && (
				<Suspense fallback={null}>
					<Voyage {...voyage} onEnd={() => setVoyage(null)} />
				</Suspense>
			)}
		</VoyageContext.Provider>
	)
}

/** @returns {{ travelTo: (toId: string) => void, lastDestination: string | null }} */
// eslint-disable-next-line react/only-export-components
export function useVoyage() {
	const context = useContext(VoyageContext)
	// Outside the provider (a test rendering one component), links simply navigate
	return context ?? { travelTo: () => {}, lastDestination: null }
}
