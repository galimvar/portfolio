import { useState } from 'react'
import { useDisclosure } from '../hooks/useDisclosure'
import { useMode } from '../mode/ModeContext'
import { MODES } from '../mode/modes'
import AdventureMap from './AdventureMap'
import styles from './GalimvarMenu.module.css'

const MENU_ID = 'galimvar-menu'

/** Stroke icons (24 x 24), drawn in currentColor */
const ICONS = {
	map: (
		<>
			<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
			<path d="M9 4v14M15 6v14" />
		</>
	),
	tour: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01" />
		</>
	),
	restart: (
		<>
			<path d="M3 12a9 9 0 1 0 3-6.7" />
			<path d="M3 4v5h5" />
		</>
	),
	direct: <path d="M4 7h13l-3-3M20 17H7l3 3" />,
}

/**
 * Galimvar's portrait, floating at the bottom right in adventure mode, and his menu:
 * an arc of spells around him on a computer, a panel rising from the bottom on a phone
 * (docs/design.md, "Galimvar, point d'entrée de l'aventure").
 *
 * The found objects (#52) join the menu with their own issue: one more entry in `actions`.
 *
 * @param {{
 *   activeSectionId: string | null,
 *   visited: string[],
 *   onRestart: () => void,
 *   onReplayTour: () => void,
 * }} props - the map needs the chapters; onRestart forgets the progress
 */
export default function GalimvarMenu({ activeSectionId, visited, onRestart, onReplayTour }) {
	const { chooseMode } = useMode()
	const menu = useDisclosure()
	const [isMapOpen, setIsMapOpen] = useState(false)

	function closeMap() {
		setIsMapOpen(false)
		// The menu entry that opened the map is gone: the focus goes back to Galimvar
		menu.buttonRef.current?.focus()
	}

	const actions = [
		{
			id: 'map',
			label: 'Carte de l’aventure',
			shortLabel: 'Carte',
			onSelect: () => setIsMapOpen(true),
		},
		{
			id: 'tour',
			label: 'Revoir la visite guidée',
			shortLabel: 'Visite',
			onSelect: onReplayTour,
		},
		{
			id: 'restart',
			label: 'Recommencer l’aventure',
			shortLabel: 'Recommencer',
			onSelect: onRestart,
		},
		{
			id: 'direct',
			label: 'Passer en accès direct',
			shortLabel: 'Accès direct',
			onSelect: () => chooseMode(MODES.DIRECT),
		},
	]

	return (
		<>
			<AdventureMap
				isOpen={isMapOpen}
				onClose={closeMap}
				currentId={activeSectionId}
				visited={visited}
			/>
			<div ref={menu.containerRef} className={styles.galimvar} data-open={menu.isOpen}>
				<button
					ref={menu.buttonRef}
					type="button"
					className={styles.portrait}
					aria-label="Menu de Galimvar"
					data-tour="galimvar"
					aria-expanded={menu.isOpen}
					aria-controls={MENU_ID}
					onClick={menu.toggle}
				>
					{/* Decorative: the button's name says who he is */}
					<img src="/galimvar/avatar.webp" alt="" width="192" height="192" />
				</button>

				{/* After the button: once the menu is open, Tab goes straight to its entries (#104) */}
				{menu.isOpen && (
					<ul id={MENU_ID} className={styles.actions}>
						{actions.map((action, index) => (
							// --slot places the entry on the arc (see GalimvarMenu.module.css)
							<li
								key={action.id}
								className={styles.action}
								style={{ '--slot': index }}
							>
								<button
									type="button"
									className={styles.actionButton}
									onClick={() => {
										menu.close()
										action.onSelect()
									}}
								>
									<svg
										aria-hidden="true"
										className={styles.icon}
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										{ICONS[action.id]}
									</svg>
									{/* The full label on a phone, the short one under the arc's round buttons */}
									<span className={styles.label}>{action.label}</span>
									<span className={styles.shortLabel} aria-hidden="true">
										{action.shortLabel}
									</span>
								</button>
							</li>
						))}
					</ul>
				)}
			</div>
		</>
	)
}
