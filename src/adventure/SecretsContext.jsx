import { createContext, Suspense, useContext, useMemo } from 'react'
import { SecretGame, SecretsCelebration } from './lazyAdventure'

const SecretsContext = createContext(null)

/**
 * Shares the secret objects with the pages (hiding places, map) and shows the mini-game
 * and Galimvar's reactions.
 *
 * @param {{
 *   secrets: ReturnType<import('./useSecretObjects').useSecretObjects>,
 *   isActive: boolean,
 *   children: import('react').ReactNode,
 * }} props - isActive: adventure mode only; in direct access nothing is hidden
 */
export function SecretsProvider({ secrets, isActive, children }) {
	const { found, playing, announcement, play, stopPlaying, win, dismiss } = secrets

	const value = useMemo(
		() => ({ play, isFound: (id) => !isActive || found.includes(id) }),
		[found, play, isActive],
	)

	return (
		<SecretsContext.Provider value={value}>
			{children}
			{/* Adventure only, loaded on demand (lazyAdventure.js) */}
			{isActive && (
				<Suspense fallback={null}>
					{playing && (
						<SecretGame objectId={playing} onWin={win} onGiveUp={stopPlaying} />
					)}
					<SecretsCelebration
						announcement={announcement}
						found={found}
						onDismiss={dismiss}
					/>
				</Suspense>
			)}
		</SecretsContext.Provider>
	)
}

/** @returns {{ play: (id: string) => void, isFound: (id: string) => boolean }} */
// eslint-disable-next-line react/only-export-components
export function useSecrets() {
	const context = useContext(SecretsContext)
	// Outside the provider (direct access, a component tested alone): nothing to find
	return context ?? { play: () => {}, isFound: () => true }
}
