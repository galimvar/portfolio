import { useEffect, useState } from 'react'
import { filterProjects } from '../data/filterProjects'
import { TECHNOLOGIES } from '../data/technologies'
import { useMode } from '../mode/ModeContext'
import { getProjects } from '../services/projectsService'
import ProjectCard from './ProjectCard'
import styles from './ProjectList.module.css'
import TagFilter from './TagFilter'
import { useTagParam } from './useTagParam'

/** Loads the projects through projectsService, lets the visitor filter them, lays out their cards. */
export default function ProjectList() {
	const { isAdventure } = useMode()
	// null means "not loaded yet": an empty array would mean "loaded, but no project"
	const [projects, setProjects] = useState(null)
	const [activeTag, setActiveTag] = useTagParam()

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

	const visibleProjects = filterProjects(projects, activeTag)
	// Only the technologies some project uses, in catalogue order: no filter leads nowhere
	const usedTechnologies = Object.keys(TECHNOLOGIES).filter((id) =>
		projects.some((project) => project.technologies.includes(id)),
	)

	return (
		<div className={styles.list}>
			<TagFilter
				technologies={usedTechnologies}
				activeTag={activeTag}
				onChange={setActiveTag}
			/>
			{/* Announces the new count when the filter changes, without moving the focus */}
			<p aria-live="polite" className="visually-hidden">
				{visibleProjects.length === 1
					? '1 projet affiché'
					: `${visibleProjects.length} projets affichés`}
			</p>
			<ul className={styles.grid}>
				{visibleProjects.map((project) => (
					<li key={project.slug}>
						<ProjectCard
							project={project}
							isAdventure={isAdventure}
							activeTag={activeTag}
						/>
					</li>
				))}
			</ul>
		</div>
	)
}
