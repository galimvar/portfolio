import { useEffect, useRef, useState } from 'react'

/**
 * Open/close state for a "disclosure": a button that shows or hides a panel
 * (the navigation on narrow screens, Galimvar's menu).
 *
 * @returns {{
 *   isOpen: boolean,
 *   toggle: () => void,
 *   close: () => void,
 *   buttonRef: import('react').RefObject<HTMLButtonElement>,
 *   containerRef: import('react').RefObject<HTMLElement>,
 * }}
 */
export function useDisclosure() {
	// Attached to the toggle button by the component (ref={buttonRef}),
	// so this hook can put the keyboard focus back on it.
	const buttonRef = useRef(null)
	// Attached to the element that holds BOTH the button and the panel (ref={containerRef}):
	// a click inside it is part of the menu, a click anywhere else is "outside"
	const containerRef = useRef(null)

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

	useEffect(() => {
		if (!isOpen) return
		if (containerRef.current === null) return

		const handleClickOutside = (event) => {
			if (!containerRef.current.contains(event.target)) {
				close()
			}
		}

		document.addEventListener('pointerdown', handleClickOutside)
		return () => {
			document.removeEventListener('pointerdown', handleClickOutside)
		}
	}, [isOpen])

	return { isOpen, toggle, close, buttonRef, containerRef }
}
