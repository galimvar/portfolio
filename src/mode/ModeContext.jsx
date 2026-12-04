import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadSavedMode, saveMode } from './modeStorage'
import { DEFAULT_MODE, MODES } from './modes'

const ModeContext = createContext(null)

/**
 * The visit mode (docs/design.md, "Deux modes, un seul contenu" and "Écran d'ouverture").
 *
 * Two separate pieces of information:
 * - mode: what the page shows. Direct access until the visitor chooses, so that the
 *   twenty components reading `isAdventure` never meet a third case.
 * - hasChosen: whether the visitor has chosen, now or during a previous visit. Only the
 *   opening screen needs it.
 *
 * Every way of picking a mode is a choice: the opening screen, the switch in the header,
 * Galimvar's "Passer en accès direct". They all go through chooseMode.
 */
export function ModeProvider({ children }) {
	const [saved] = useState(loadSavedMode)
	const [mode, setMode] = useState(saved ?? DEFAULT_MODE)
	const [hasChosen, setHasChosen] = useState(saved !== null)

	const chooseMode = useCallback((chosen) => {
		setMode(chosen)
		setHasChosen(true)
		saveMode(chosen)
	}, [])

	useEffect(() => {
		// Exposes the mode to CSS: [data-mode='aventure'] { ... }
		document.documentElement.dataset.mode = mode
	}, [mode])

	const value = useMemo(
		() => ({ mode, isAdventure: mode === MODES.ADVENTURE, hasChosen, chooseMode }),
		[mode, hasChosen, chooseMode],
	)

	return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>
}

// eslint-disable-next-line react/only-export-components
export function useMode() {
	const context = useContext(ModeContext)
	if (!context) {
		throw new Error('useMode must be used inside <ModeProvider>')
	}
	return context
}
