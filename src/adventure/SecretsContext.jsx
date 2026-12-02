import { createContext, useContext, useMemo } from 'react'
import SecretGame from '../components/SecretGame'
import SecretsCelebration from '../components/SecretsCelebration'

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
			{isActive && playing && (
				<SecretGame objectId={playing} onWin={win} onGiveUp={stopPlaying} />
			)}
			{isActive && (
				<SecretsCelebration announcement={announcement} found={found} onDismiss={dismiss} />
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
