import { act } from '@testing-library/react'

/**
 * jsdom does not implement IntersectionObserver (it has no layout engine).
 * This fake records every observer created, so tests can trigger intersections by hand.
 */
const observers = new Set()

export class MockIntersectionObserver {
	constructor(callback, options = {}) {
		this.callback = callback
		this.options = options
		this.elements = new Set()
		observers.add(this)
	}

	observe(element) {
		// Same behavior as real browsers: observing anything but an Element throws
		if (!(element instanceof Element)) {
			throw new TypeError(
				"Failed to execute 'observe' on 'IntersectionObserver': parameter 1 is not of type 'Element'.",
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

	takeRecords() {
		return []
	}
}

/**
 * Simulates the browser reporting that sections entered or left the observed zone.
 *
 * @param {{ id: string, isIntersecting: boolean }[]} changes
 * @example triggerIntersection([{ id: 'profil', isIntersecting: true }])
 */
export function triggerIntersection(changes) {
	act(() => {
		for (const observer of observers) {
			const entries = changes
				.map(({ id, isIntersecting }) => {
					// Same behavior as real browsers: an element removed from the page (unmounted
					// by React) is still observed, but never reported again. #122
					const target = [...observer.elements].find(
						(element) => element.id === id && element.isConnected,
					)
					return (
						target && {
							target,
							isIntersecting,
							intersectionRatio: isIntersecting ? 1 : 0,
						}
					)
				})
				.filter(Boolean)
			if (entries.length > 0) observer.callback(entries, observer)
		}
	})
}

/** Number of observers still alive: useful to check that cleanup disconnects them. */
export function activeObserverCount() {
	return observers.size
}

export function resetObservers() {
	observers.clear()
}
