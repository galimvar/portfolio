import { lazy } from 'react'

/**
 * The adventure's components, loaded on demand (#103, docs/design.md "Performance").
 *
 * `import()` (with brackets) is a dynamic import: the bundler puts adventureParts.js and all
 * it needs in a separate file, fetched when the promise starts. Every component below shares
 * the same import, hence the same file, fetched once: the browser keeps the module.
 *
 * Each one is a `React.lazy` component: render it inside a <Suspense>, which shows its
 * fallback while the file arrives.
 */
const loadAdventure = () => import('./adventureParts')

/** A lazy component, picked by its name among the adventure's parts */
const part = (name) => lazy(() => loadAdventure().then((parts) => ({ default: parts[name] })))

export const ChapterArrival = part('ChapterArrival')
export const GalimvarMenu = part('GalimvarMenu')
export const SecretGame = part('SecretGame')
export const SecretsCelebration = part('SecretsCelebration')
export const TourGuide = part('TourGuide')
export const Voyage = part('Voyage')
