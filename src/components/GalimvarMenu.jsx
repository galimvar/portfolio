import { useDisclosure } from '../hooks/useDisclosure'
import { useMode } from '../mode/ModeContext'
import { MODES } from '../mode/modes'
import styles from './GalimvarMenu.module.css'

const MENU_ID = 'galimvar-menu'

/** Stroke icons (24 x 24), drawn in currentColor */
const ICONS = {
	direct: <path d="M4 7h13l-3-3M20 17H7l3 3" />,
}

/**
 * Galimvar's portrait, floating at the bottom right in adventure mode, and his menu:
 * an arc of spells around him on a computer, a panel rising from the bottom on a phone
 * (docs/design.md, "Galimvar, point d'entrée de l'aventure").
 *
 * The map (#49), the found objects (#52) and the guided tour (#51) join the menu
 * with their own issues: each is one more entry in `actions`.
 */
export default function GalimvarMenu() {
	const { setMode } = useMode()
	const menu = useDisclosure()

	const actions = [
		{
			id: 'direct',
			label: 'Passer en accès direct',
			shortLabel: 'Accès direct',
			onSelect: () => setMode(MODES.DIRECT),
		},
	]

	return (
		<div ref={menu.containerRef} className={styles.galimvar} data-open={menu.isOpen}>
			{menu.isOpen && (
				<ul id={MENU_ID} className={styles.actions}>
					{actions.map((action, index) => (
						// --slot places the entry on the arc (see GalimvarMenu.module.css)
						<li key={action.id} className={styles.action} style={{ '--slot': index }}>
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

			<button
				ref={menu.buttonRef}
				type="button"
				className={styles.portrait}
				aria-label="Menu de Galimvar"
				aria-expanded={menu.isOpen}
				aria-controls={MENU_ID}
				onClick={menu.toggle}
			>
				{/* Decorative: the button's name says who he is */}
				<img src="/galimvar/avatar.webp" alt="" width="192" height="192" />
			</button>
		</div>
	)
}
