import * as matchers from '@testing-library/jest-dom/matchers'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { installDialog } from './dialog'
import { MockIntersectionObserver, resetObservers } from './intersectionObserver'
import { installMatchMedia, resetMatchMedia } from './matchMedia'
import { MockResizeObserver, resetResizeObservers } from './resizeObserver'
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

// Same for ResizeObserver: a fake whose notifications a test triggers by hand
window.ResizeObserver = MockResizeObserver
afterEach(() => resetResizeObservers())

// jsdom has no matchMedia: a fake that behaves like the browser's (./matchMedia.js).
// By default, a wide screen and no reduced motion. A test can change it with
// setNarrowScreen(true) from ./matchMedia.js, or setReducedMotion(true) from ./pointer.js
installMatchMedia()
afterEach(() => resetMatchMedia())

// The adventure's components are loaded on demand in the app (lazyAdventure.js): in the
// tests, the very same components, already loaded, so that a test reads the page as soon as
// it is rendered. lazyAdventure.test.jsx checks the loading on demand itself
vi.mock('../adventure/lazyAdventure', () => import('../adventure/adventureParts'))
