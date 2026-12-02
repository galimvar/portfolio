import { Outlet, useNavigate } from 'react-router-dom'
import { SecretsProvider } from '../adventure/SecretsContext'
import { useSecretObjects } from '../adventure/useSecretObjects'
import { useTour } from '../adventure/useTour'
import { useVisitedChapters } from '../adventure/useVisitedChapters'
import { VoyageProvider } from '../adventure/VoyageContext'
import AmbianceStage from '../ambiances/AmbianceStage'
import { SECTION_IDS } from '../content/sections'
import { useMode } from '../mode/ModeContext'
import ChapterArrival from './ChapterArrival'
import GalimvarMenu from './GalimvarMenu'
import Header from './Header'
import TourGuide from './TourGuide'
import styles from './Layout.module.css'
import { useActiveSection } from './useActiveSection'
import { useScrollToHash } from './useScrollToHash'

export default function Layout() {
	useScrollToHash()
	const { isAdventure } = useMode()
	// One observer for the whole page, shared by the navigation and the ambiance
	const activeSectionId = useActiveSection(SECTION_IDS)
	// Remembered in both modes: a visitor who switches to the adventure keeps their progress
	const [visitedChapters, resetVisitedChapters] = useVisitedChapters(activeSectionId)
	const navigate = useNavigate()
	const tour = useTour(isAdventure)
	const secrets = useSecretObjects()

	// "Recommencer l'aventure": progress forgotten, back to the inn, the tour offered again.
	// Every secret object goes back to its hiding place.
	function restartAdventure() {
		resetVisitedChapters()
		tour.reset()
		secrets.reset()
		navigate('/#accueil')
		// Already on /#accueil, the hash does not change and nothing would scroll
		window.scrollTo({ top: 0 })
	}

	return (
		<VoyageProvider currentId={activeSectionId} visited={visitedChapters}>
			<SecretsProvider secrets={secrets} isActive={isAdventure}>
				<div className={styles.container}>
					{/* Part of the adventure staging: direct access stays plain (docs/design.md) */}
					{isAdventure && <AmbianceStage chapterId={activeSectionId} />}
					<a href="#contenu" className={styles.skipLink}>
						Aller au contenu
					</a>
					<Header activeSectionId={activeSectionId} />
					<main id="contenu" className={styles.main}>
						<Outlet />
					</main>
					{/* After the content in the reading order: a keyboard user meets the page first */}
					{isAdventure && (
						<>
							<GalimvarMenu
								activeSectionId={activeSectionId}
								visited={visitedChapters}
								onRestart={restartAdventure}
								onReplayTour={tour.replay}
							/>
							<TourGuide tour={tour} />
							<ChapterArrival
								visited={visitedChapters}
								currentId={activeSectionId}
								// Galimvar says one thing at a time: no line while the tour talks
								isTourShown={['offered', 'running'].includes(tour.state.status)}
							/>
						</>
					)}
				</div>
			</SecretsProvider>
		</VoyageProvider>
	)
}
