import { getContextLabel } from '../content/projectLabels'
import { TECHNOLOGIES } from '../data/technologies'
import styles from './ProjectCard.module.css'

/**
 * One project, as a card. A single component for both modes:
 * the content is written once, only the look and the context words change.
 */
export default function ProjectCard({ project, isAdventure }) {
	const titleId = `project-${project.slug}-title`
	const links = [
		{ label: 'Code', url: project.links.github },
		{ label: 'Démo', url: project.links.demo },
	].filter((link) => link.url)

	return (
		<article
			aria-labelledby={titleId}
			className={`${styles.card} ${isAdventure ? styles.quest : ''}`}
		>
			<p className={styles.context}>{getContextLabel(project.context, isAdventure)}</p>
			<h3 id={titleId} className={styles.title}>
				{project.title}
			</h3>
			<p className={styles.summary}>{project.summary}</p>

			<ul className={styles.technologies} aria-label="Technologies">
				{project.technologies.map((id) => (
					<li key={id} className={styles.technology}>
						{TECHNOLOGIES[id]?.label ?? id}
					</li>
				))}
			</ul>

			{links.length > 0 && (
				<ul className={styles.links}>
					{links.map((link) => (
						<li key={link.label}>
							{/* Out of context, a list of "Code" links means nothing to a screen reader:
							    the accessible name adds the project, and starts with the visible word */}
							<a
								href={link.url}
								aria-label={`${link.label} de ${project.title}`}
								className={styles.link}
							>
								{link.label}
								<span aria-hidden="true"> ↗</span>
							</a>
						</li>
					))}
				</ul>
			)}
		</article>
	)
}
