import * as matchers from '@testing-library/jest-dom/matchers'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { installDialog } from './dialog'
import { MockIntersectionObserver, resetObservers } from './intersectionObserver'
import { resetPageMetrics } from './scroll'

// Register jest-dom matchers (toBeInTheDocument, toHaveTextContent...) explicitly
expect.extend(matchers)

// jsdom does not implement scrolling: stub it so components that scroll can be tested
window.scrollTo = vi.fn()
Element.prototype.scrollIntoView = vi.fn()

// jsdom has no <dialog> behaviour: showModal, close, Escape and focus return, as in browsers
installDialog()

// jsdom gives every page a height of 0, as if it were always scrolled to the bottom:
// every test starts at the top of a long page instead, like a real home page
beforeEach(() => resetPageMetrics())

// jsdom has no layout engine, hence no IntersectionObserver: use a controllable fake
window.IntersectionObserver = MockIntersectionObserver
afterEach(() => resetObservers())

// jsdom has no matchMedia: by default, the visitor does not prefer reduced motion.
// A test can override it with setReducedMotion(true) from ./pointer.js
window.matchMedia = (query) => ({
	matches: false,
	media: query,
	addEventListener() {},
	removeEventListener() {},
})
