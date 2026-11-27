import { Link } from 'react-router-dom'
import { SECTIONS } from '../content/sections'
import { useMode } from '../mode/ModeContext'
import ModeSwitch from './ModeSwitch'
import styles from './Header.module.css'

/** @param {{ activeSectionId: string | null }} props - section being read (from Layout) */
export default function Header({ activeSectionId }) {
	const { isAdventure } = useMode()

	return (
		<header className={styles.header}>
			<Link to="/" className={styles.logo} aria-label="Rémy Lagarre, retour à l'accueil">
				R · L
			</Link>

			<nav aria-label="Navigation principale" className={styles.nav}>
				<ul className={styles.links}>
					{SECTIONS.map((section) => (
						<li key={section.id}>
							{/* Absolute path so the links also work from /projets/:slug */}
							<Link
								to={`/#${section.id}`}
								className={styles.link}
								// Tells screen readers which section is being read
								aria-current={
									activeSectionId === section.id ? 'location' : undefined
								}
							>
								{isAdventure ? section.scene : section.label}
							</Link>
						</li>
					))}
				</ul>
			</nav>

			<ModeSwitch />
		</header>
	)
}
