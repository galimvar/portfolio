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
		// TODO(human): listen to the pointer, and call callbackRef.current at most once per frame.
		//
		// Steps:
		// 1. If the visitor prefers reduced motion, do nothing (prefersReducedMotion()).
		// 2. Listen to `pointermove` AND `pointerdown` on `window`
		//    (pointerdown: a finger tapping the screen on mobile, without moving).
		// 3. In the listener, only remember the latest position (event.clientX, event.clientY).
		// 4. If no frame is already scheduled, schedule one with requestAnimationFrame;
		//    in that frame, call callbackRef.current with the remembered position.
		// 5. Return a cleanup function: remove both listeners, and cancel a frame still pending.
		//
		// To weigh:
		// - Where do you store "the latest position" and "is a frame already scheduled"?
		//   Plain variables inside this effect are enough: why don't they need to be React state?
		// - requestAnimationFrame returns an id: what is it for?
		// - Look at the `passive: true` listener option: what does it promise the browser?
		//
		// Docs: https://developer.mozilla.org/fr/docs/Web/API/Window/requestAnimationFrame
	}, [])
}
