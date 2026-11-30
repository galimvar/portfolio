import { act } from '@testing-library/react'
import { vi } from 'vitest'

/**
 * Simulates the pointer (mouse, finger or pen) at a position of the screen.
 *
 * @param {number} x - clientX, in px
 * @param {number} y - clientY, in px
 * @param {'pointermove' | 'pointerdown'} [type] - pointerdown = a finger tapping the screen
 */
export function movePointer(x, y, type = 'pointermove') {
	act(() => {
		window.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, bubbles: true }))
	})
}

/** Waits for the next animation frame (requestAnimationFrame) to run. */
export async function nextFrame() {
	await act(() => new Promise((resolve) => requestAnimationFrame(() => resolve())))
}

/** Makes prefers-reduced-motion match (or not) until the mock is restored. */
export function setReducedMotion(enabled) {
	vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
		matches: enabled && query.includes('prefers-reduced-motion'),
		media: query,
		addEventListener() {},
		removeEventListener() {},
	}))
}
