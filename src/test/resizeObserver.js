import { act } from '@testing-library/react'

/**
 * jsdom does not implement ResizeObserver (it has no layout engine).
 * This fake records every observer created, so tests can report size changes by hand.
 *
 * One difference with browsers: a browser also sends a first notification right after
 * observe(), with the element's current size. The fake does not: a test that needs it
 * calls triggerResize() itself, after rendering.
 */
const observers = new Set()

export class MockResizeObserver {
	constructor(callback) {
		this.callback = callback
		this.elements = new Set()
		observers.add(this)
	}

	observe(element) {
		// Same behavior as real browsers: observing anything but an Element throws
		if (!(element instanceof Element)) {
			throw new TypeError(
				"Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element'.",
			)
		}
		this.elements.add(element)
	}

	unobserve(element) {
		this.elements.delete(element)
	}

	disconnect() {
		this.elements.clear()
		observers.delete(this)
	}
}

/** The entry a browser would give for an element of this size. */
function entryFor(target, { width = 0, height = 0 }) {
	return {
		target,
		// An array in browsers too: one box per fragment (a single one outside of print)
		borderBoxSize: [{ inlineSize: width, blockSize: height }],
		contentBoxSize: [{ inlineSize: width, blockSize: height }],
		contentRect: { x: 0, y: 0, top: 0, left: 0, width, height },
	}
}

/**
 * Simulates the browser reporting that an element changed size.
 *
 * @example triggerResize(screen.getByRole('banner'), { height: 137 })
 */
export function triggerResize(element, size = {}) {
	act(() => {
		for (const observer of observers) {
			if (observer.elements.has(element)) {
				observer.callback([entryFor(element, size)], observer)
			}
		}
	})
}

/**
 * Simulates every observed element changing size at once, whatever is observed:
 * for a test that checks a reaction to "the page changed size", not a choice of element.
 */
export function triggerResizeEverywhere() {
	act(() => {
		for (const observer of [...observers]) {
			const entries = [...observer.elements].map((element) => entryFor(element, {}))
			if (entries.length > 0) observer.callback(entries, observer)
		}
	})
}

export function resetResizeObservers() {
	observers.clear()
}
