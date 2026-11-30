import { useEffect, useRef, useState } from 'react'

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

	const [isOpen, setIsOpen] = useState(false)

	const toggle = () => setIsOpen((current) => !current)
	const close = () => setIsOpen(false)

	useEffect(() => {
		if (!isOpen) return

		const handleKeyDown = (event) => {
			if (event.key === 'Escape') {
				close()
				buttonRef.current.focus()
			}
		}

		document.addEventListener('keydown', handleKeyDown)
		return () => {
			document.removeEventListener('keydown', handleKeyDown)
		}
	}, [isOpen])

	return { isOpen, toggle, close, buttonRef }
}
