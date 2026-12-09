import { Suspense, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { getDiscoveredChapters } from '../adventure/discoveredChapters'
import { ChapterArrival, GalimvarMenu, TourGuide } from '../adventure/lazyAdventure'
import { SecretsProvider } from '../adventure/SecretsContext'
import { useSecretObjects } from '../adventure/useSecretObjects'
import { useTour } from '../adventure/useTour'
import { useVisitedChapters } from '../adventure/useVisitedChapters'
import { VoyageProvider } from '../adventure/VoyageContext'
import AmbianceStage from '../ambiances/AmbianceStage'
import { SECTION_IDS } from '../content/sections'
import { TOUR_OFFER, TOUR_OFFER_AFTER_FIRE } from '../content/galimvarLines'
import { useMode } from '../mode/ModeContext'
import Header from './Header'
import OpeningScreen from './OpeningScreen'
import styles from './Layout.module.css'
import { useActiveSection } from './useActiveSection'
import { useScrollToHash } from './useScrollToHash'

export default function Layout() {
	useScrollToHash()
	const { isAdventure, hasChosen } = useMode()
	// The opening screen is only for a first visitor who lands on the home page: a direct
	// link (/#contact, /projets/adaquiz) opens what it points to, in direct access.
	// Decided once, on arrival: it stays until it is over, adventure's first scene included
	const location = useLocation()
	const [isOpeningShown, setIsOpeningShown] = useState(
		() => !hasChosen && location.pathname === '/' && !location.hash,
	)
	const mainRef = useRef(null)
	// Right after the fire, Galimvar has already introduced himself: his offer changes
	const [hasBurnt, setHasBurnt] = useState(false)
	// One observer for the whole page, shared by the navigation and the ambiance
	// The pathname, not the hash: a new page brings new sections, a new hash does not
	const activeSectionId = useActiveSection(SECTION_IDS, location.pathname)
	// Remembered in both modes: a visitor who switches to the adventure keeps their progress
	const [visitedChapters, resetVisitedChapters] = useVisitedChapters(activeSectionId)
	// In the adventure, the page holds the chapters discovered so far (docs/design.md,
	// "Chapitres à découvrir"): those read, and the one the visitor is heading to
	const discovered = getDiscoveredChapters({
		isAdventure,
		visited: visitedChapters,
		destinationId:
			location.pathname === '/' && location.hash
				? decodeURIComponent(location.hash.slice(1))
				: null,
	})
	const navigate = useNavigate()
	const tour = useTour(isAdventure)
	const secrets = useSecretObjects()

	// "Recommencer l'aventure": progress forgotten, back to the inn, the tour offered again.
	// Every secret object goes back to its hiding place.
	function restartAdventure() {
		resetVisitedChapters()
		tour.reset()
		secrets.reset()
		setHasBurnt(false)
		navigate('/#accueil')
		// Already on /#accueil, the hash does not change and nothing would scroll
		window.scrollTo({ top: 0 })
	}

	// The opening is over: the visitor starts reading, from the content. After the render
	// that removed it: while a modal dialog is open, the page behind cannot take the focus
	const wasOpeningShown = useRef(isOpeningShown)
	useEffect(() => {
		if (wasOpeningShown.current && !isOpeningShown)
			mainRef.current.focus({ preventScroll: true })
		wasOpeningShown.current = isOpeningShown
	}, [isOpeningShown])

	return (
		<VoyageProvider currentId={activeSectionId} visited={visitedChapters}>
			<SecretsProvider secrets={secrets} isActive={isAdventure}>
				<div className={styles.container}>
					{/* Part of the adventure staging: direct access stays plain (docs/design.md) */}
					{isAdventure && <AmbianceStage chapterId={activeSectionId} />}
					<a href="#contenu" className={styles.skipLink}>
						Aller au contenu
					</a>
					<Header activeSectionId={activeSectionId} discovered={discovered} />
					<main id="contenu" ref={mainRef} tabIndex={-1} className={styles.main}>
						<Outlet context={{ discovered, activeSectionId }} />
					</main>
					{isOpeningShown && (
						<OpeningScreen
							onDone={(end) => {
								setIsOpeningShown(false)
								setHasBurnt(Boolean(end?.hasBurnt))
							}}
						/>
					)}
					{/* After the content in the reading order: a keyboard user meets the page first.
					    Not during the opening: Galimvar speaks there, one thing at a time.
					    Adventure only, loaded on demand (lazyAdventure.js) */}
					{isAdventure && !isOpeningShown && (
						<Suspense fallback={null}>
							<GalimvarMenu
								activeSectionId={activeSectionId}
								visited={visitedChapters}
								onRestart={restartAdventure}
								onReplayTour={tour.replay}
							/>
							<TourGuide
								tour={tour}
								offer={hasBurnt ? TOUR_OFFER_AFTER_FIRE : TOUR_OFFER}
							/>
							<ChapterArrival
								visited={visitedChapters}
								currentId={activeSectionId}
								// Galimvar says one thing at a time: no line while the tour talks
								isTourShown={['offered', 'running'].includes(tour.state.status)}
							/>
						</Suspense>
					)}
				</div>
			</SecretsProvider>
		</VoyageProvider>
	)
}
