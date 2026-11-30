import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'

/**
 * Follows the mouse, finger or pen anywhere on the page.
 *
 * Calls `onPointer({ x, y })` (viewport coordinates, in px) at most once per frame,
 * with the latest position. Does nothing when the visitor prefers reduced motion.
 *
 * @param {(point: { x: number, y: number }) => void} onPointer
 */
export function usePointer(onPointer) {
	// Keeps the latest callback without restarting the effect when the component re-renders:
	// the listeners below are added once, and always call the current version.
	const callbackRef = useRef(onPointer)
	useEffect(() => {
		callbackRef.current = onPointer
	})

	useEffect(() => {
		if (prefersReducedMotion()) {
			return
		}

		let latest = null // Latest pointer position, read when the frame runs
		let frameId = null // Id of the booked frame, or null if none

		function handlePointer(event) {
			latest = { x: event.clientX, y: event.clientY }

			if (frameId !== null) return

			frameId = requestAnimationFrame(() => {
				callbackRef.current({ x: latest.x, y: latest.y })

				frameId = null
			})
		}

		window.addEventListener('pointermove', handlePointer, { passive: true })
		window.addEventListener('pointerdown', handlePointer, { passive: true })

		return () => {
			window.removeEventListener('pointermove', handlePointer)
			window.removeEventListener('pointerdown', handlePointer)
			cancelAnimationFrame(frameId)
		}
	}, [])
}
