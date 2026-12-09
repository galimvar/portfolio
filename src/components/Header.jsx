import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useVoyage } from '../adventure/VoyageContext'
import { SECTIONS } from '../content/sections'
import { useDisclosure } from '../hooks/useDisclosure'
import { useMode } from '../mode/ModeContext'
import ModeSwitch from './ModeSwitch'
import styles from './Header.module.css'
import { useHeaderHeight } from './useHeaderHeight'

const NAV_ID = 'main-navigation'
const UNEXPLORED_ID = 'nav-unexplored'

/**
 * @param {{ activeSectionId: string | null, discovered: string[] }} props - from Layout:
 *   the section being read, and the chapters discovered so far (all of them in direct access)
 */
export default function Header({ activeSectionId, discovered }) {
	const { isAdventure } = useMode()
	const menu = useDisclosure()
	const { travelTo } = useVoyage()
	const headerRef = useRef(null)
	useHeaderHeight(headerRef)

	return (
		// data-menu-open drives the narrow-screen layout in Header.module.css
		<header ref={headerRef} className={styles.header} data-menu-open={menu.isOpen}>
			{/* The name starts with the visible text (WCAG 2.5.3): "R · L, Rémy Lagarre, accueil" */}
			<Link to="/" className={styles.logo}>
				R · L<span className="visually-hidden">, Rémy Lagarre, accueil</span>
			</Link>

			{/* Only visible on narrow screens (see Header.module.css) */}
			<button
				ref={menu.buttonRef}
				type="button"
				className={styles.menuButton}
				// On a phone the navigation is folded: the tour points at its button instead
				data-tour="chapters"
				aria-expanded={menu.isOpen}
				aria-controls={NAV_ID}
				onClick={menu.toggle}
			>
				<svg
					aria-hidden="true"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
				>
					{menu.isOpen ? (
						<path d="M6 6l12 12M18 6L6 18" />
					) : (
						<path d="M4 7h16M4 12h16M4 17h16" />
					)}
				</svg>
				{menu.isOpen ? 'Fermer' : 'Menu'}
			</button>

			<nav
				id={NAV_ID}
				aria-label="Navigation principale"
				className={styles.nav}
				data-tour="chapters"
			>
				<ul className={styles.links}>
					{SECTIONS.map((section) => {
						// Still in the table of contents: a click discovers it, with the voyage
						const isUnexplored = isAdventure && !discovered.includes(section.id)
						return (
							<li key={section.id}>
								{/* Absolute path so the links also work from /projets/:slug */}
								<Link
									to={`/#${section.id}`}
									className={styles.link}
									data-unexplored={isUnexplored}
									// Its name stays the chapter's; screen readers add "inexploré"
									aria-describedby={isUnexplored ? UNEXPLORED_ID : undefined}
									// Tells screen readers which section is being read
									aria-current={
										activeSectionId === section.id ? 'location' : undefined
									}
									onClick={() => {
										menu.close()
										// In adventure mode, a first trip to this chapter plays the voyage
										travelTo(section.id)
									}}
								>
									{isAdventure ? section.scene : section.label}
								</Link>
							</li>
						)
					})}
				</ul>
				{/* The description of every chapter not discovered yet */}
				<span id={UNEXPLORED_ID} className="visually-hidden">
					inexploré
				</span>
			</nav>

			<div className={styles.switch} data-tour="mode-switch">
				<ModeSwitch />
			</div>
		</header>
	)
}
