import { act } from '@testing-library/react'

/**
 * jsdom has no matchMedia (it has no screen). This fake behaves like the browser's:
 * - `matches` is live: it always says whether the query matches the screen right now
 * - a "change" event fires on each list whose answer changes, with { matches, media }
 * - removeEventListener really stops the calls
 *
 * By default, no query matches: a wide screen, no reduced motion.
 */
let isMatching = () => false
const lists = new Set()

function createList(query) {
	const listeners = new Set()
	const list = {
		media: query,
		get matches() {
			return isMatching(query)
		},
		addEventListener(type, listener) {
			if (type === 'change') listeners.add(listener)
		},
		removeEventListener(type, listener) {
			if (type === 'change') listeners.delete(listener)
		},
		listeners,
	}
	lists.add(list)
	return list
}

export function installMatchMedia() {
	window.matchMedia = createList
}

/**
 * Changes which queries match, as if the screen changed (a window resized, a phone turned),
 * and fires "change" on every list whose answer changed.
 *
 * @param {(query: string) => boolean} predicate - e.g. (query) => query.includes('max-width')
 */
export function setMatchingQueries(predicate) {
	const before = new Map([...lists].map((list) => [list, list.matches]))
	isMatching = predicate
	act(() => {
		for (const list of lists) {
			if (list.matches === before.get(list)) continue
			const event = { type: 'change', matches: list.matches, media: list.media }
			for (const listener of list.listeners) listener(event)
		}
	})
}

/** A phone: under 40rem, the narrow-screen query matches */
export function setNarrowScreen(narrow) {
	setMatchingQueries((query) => narrow && query.includes('max-width'))
}

/** How many "change" listeners are still listening, across every list */
export function countMediaListeners() {
	return [...lists].reduce((count, list) => count + list.listeners.size, 0)
}

export function resetMatchMedia() {
	isMatching = () => false
	lists.clear()
}
