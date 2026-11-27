import { Outlet } from 'react-router-dom'
import { useMode } from '../mode/ModeContext'
import AnimatedBackground from './AnimatedBackground'
import Header from './Header'
import styles from './Layout.module.css'
import { useScrollToHash } from './useScrollToHash'

export default function Layout() {
	useScrollToHash()
	const { isAdventure } = useMode()

	return (
		<div className={styles.container}>
			{/* Part of the adventure staging: direct access stays plain (docs/design.md) */}
			{isAdventure && <AnimatedBackground />}
			<a href="#contenu" className={styles.skipLink}>
				Aller au contenu
			</a>
			<Header />
			<main id="contenu" className={styles.main}>
				<Outlet />
			</main>
		</div>
	)
}
