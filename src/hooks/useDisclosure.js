import { useRef } from 'react'

/**
 * Open/close state for a "disclosure": a button that shows or hides a panel
 * (here, the navigation on narrow screens).
 *
 * @returns {{
 *   isOpen: boolean,
 *   toggle: () => void,
 *   close: () => void,
 *   buttonRef: import('react').RefObject<HTMLButtonElement>,
 * }}
 */
export function useDisclosure() {
	// Attached to the toggle button by the component (ref={buttonRef}),
	// so this hook can put the keyboard focus back on it.
	const buttonRef = useRef(null)

	// TODO(human): manage the open/close state of the panel.
	//
	// 1. isOpen: is the panel open? (it starts closed)
	// 2. toggle(): opens it if closed, closes it if open (the button's onClick)
	// 3. close(): closes it (called when a navigation link is clicked)
	// 4. While the panel is open, pressing Escape closes it AND puts the keyboard
	//    focus back on the button: buttonRef.current.focus()
	//
	// To weigh:
	// - Escape must work wherever the focus is: where do you listen to the key?
	// - The Escape listener only makes sense while the panel is open: when do you add
	//   it, and when do you remove it?
	// - Why give the focus back to the button after Escape, but not after a link click?

	return { isOpen: false, toggle: () => {}, close: () => {}, buttonRef }
}
