import { act } from '@testing-library/react'

/**
 * jsdom has no layout: the page never scrolls and every height is 0, so an empty page
 * would always look "scrolled to the bottom". These helpers set the three values a
 * browser would report.
 */

/** Sets the scroll position and heights, without firing any event. */
export function setPageMetrics({ scrollTop, viewportHeight, pageHeight }) {
	Object.defineProperty(window, 'scrollY', { value: scrollTop, configurable: true })
	Object.defineProperty(window, 'innerHeight', { value: viewportHeight, configurable: true })
	Object.defineProperty(document.documentElement, 'scrollHeight', {
		value: pageHeight,
		configurable: true,
	})
}

/** A long home page, seen from its top: the default of every test (see setup.js). */
export function resetPageMetrics() {
	setPageMetrics({ scrollTop: 0, viewportHeight: 800, pageHeight: 3000 })
}

/**
 * Scrolls the page: sets the values, then fires the "scroll" event the browser sends
 * while the visitor scrolls.
 *
 * @example scrollPage({ scrollTop: 2200, viewportHeight: 800, pageHeight: 3000 })
 */
export function scrollPage(metrics) {
	act(() => {
		setPageMetrics(metrics)
		window.dispatchEvent(new Event('scroll'))
	})
}
