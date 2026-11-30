import { useEffect, useState } from 'react'
import { useMode } from '../mode/ModeContext'
import { getProjects } from '../services/projectsService'
import ProjectCard from './ProjectCard'
import styles from './ProjectList.module.css'

/** Loads the projects through projectsService and lays out their cards. */
export default function ProjectList() {
	const { isAdventure } = useMode()
	// null means "not loaded yet": an empty array would mean "loaded, but no project"
	const [projects, setProjects] = useState(null)

	useEffect(() => {
		let isWaiting = true
		getProjects().then((loadedProjects) => {
			if (isWaiting) {
				setProjects(loadedProjects)
			}
		})

		return () => {
			isWaiting = false
		}
	}, [])

	if (projects === null) {
		// role="status": screen readers announce the message without moving the focus
		return (
			<p role="status" className={styles.status}>
				Chargement des projets…
			</p>
		)
	}

	return (
		<ul className={styles.grid}>
			{projects.map((project) => (
				<li key={project.slug}>
					<ProjectCard project={project} isAdventure={isAdventure} />
				</li>
			))}
		</ul>
	)
}
