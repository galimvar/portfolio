import { Outlet } from 'react-router-dom'
import { useVisitedChapters } from '../adventure/useVisitedChapters'
import AmbianceStage from '../ambiances/AmbianceStage'
import { SECTION_IDS } from '../content/sections'
import { useMode } from '../mode/ModeContext'
import GalimvarMenu from './GalimvarMenu'
import Header from './Header'
import styles from './Layout.module.css'
import { useActiveSection } from './useActiveSection'
import { useScrollToHash } from './useScrollToHash'

export default function Layout() {
	useScrollToHash()
	const { isAdventure } = useMode()
	// One observer for the whole page, shared by the navigation and the ambiance
	const activeSectionId = useActiveSection(SECTION_IDS)
	// Remembered in both modes: a visitor who switches to the adventure keeps their progress
	const visitedChapters = useVisitedChapters(activeSectionId)

	return (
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
				<GalimvarMenu activeSectionId={activeSectionId} visited={visitedChapters} />
			)}
		</div>
	)
}
