/**
 * Everything the adventure shows and direct access never does (#103): Galimvar's menu and
 * its map, the guided tour, his lines on arriving in a chapter, the voyage, the mini-games
 * and the collection.
 *
 * One module for all of them: the bundler puts it in its own file, downloaded the first time
 * the adventure needs one of them (lazyAdventure.js). A visitor in direct access never gets it.
 */
export { default as ChapterArrival } from '../components/ChapterArrival'
export { default as GalimvarMenu } from '../components/GalimvarMenu'
export { default as SecretGame } from '../components/SecretGame'
export { default as SecretsCelebration } from '../components/SecretsCelebration'
export { default as TourGuide } from '../components/TourGuide'
export { default as Voyage } from '../components/Voyage'
