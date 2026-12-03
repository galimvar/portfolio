import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useVoyage } from '../adventure/VoyageContext'
import { SKILL_GROUPS, SKILLS_LEGEND } from '../content/skills'
import { countProjectsByTechnology } from '../data/countProjectsByTechnology'
import { useMode } from '../mode/ModeContext'
import { getProjects } from '../services/projectsService'
import SecretObject from './SecretObject'
import styles from './SkillsChapter.module.css'

/**
 * Chapter 3, the skills (#72, docs/design.md "Compétences"): four groups, no gauges.
 * A technology used by some projects leads to the project list, filtered on it; the
 * counts come from the projects themselves, never written by hand.
 */
export default function SkillsChapter() {
	const { isAdventure } = useMode()
	const { travelTo } = useVoyage()
	// Until the projects are loaded, no counts: every skill shows as a plain one
	const [counts, setCounts] = useState({})

	useEffect(() => {
		let isWaiting = true
		getProjects().then((projects) => {
			if (isWaiting) {
				setCounts(countProjectsByTechnology(projects))
			}
		})

		return () => {
			isWaiting = false
		}
	}, [])

	return (
		<div className={isAdventure ? styles.adventure : styles.direct}>
			<p className={styles.legend}>{SKILLS_LEGEND}</p>
			<ul className={styles.groups}>
				{SKILL_GROUPS.map((group) => (
					<li key={group.title} className={styles.group}>
						{isAdventure && (
							<span className={styles.rune} aria-hidden="true">
								{group.rune}
							</span>
						)}
						{/* A secret object hides in the card (adventure mode only, see SecretObject) */}
						{group.secret && (
							<SecretObject id={group.secret.id} spot={group.secret.spot} />
						)}
						<h3 className={styles.title}>{group.title}</h3>
						<p className={styles.phrase}>{group.phrase}</p>
						<ul className={styles.skills} aria-label={`Compétences ${group.title}`}>
							{group.skills.map((skill) => {
								const count = counts[skill.technology] ?? 0
								return (
									<li key={skill.label}>
										{count > 0 ? (
											<Link
												className={styles.linked}
												to={{
													pathname: '/',
													search: `?tag=${skill.technology}`,
													hash: '#projets',
												}}
												// In adventure mode, a first trip to the projects plays the voyage
												onClick={() => travelTo('projets')}
											>
												{skill.label}
												{/* A pause for screen readers: "React, 2 projets" */}
												<span className="visually-hidden">,</span>{' '}
												<span className={styles.count}>
													{count} projet{count > 1 ? 's' : ''}
												</span>
												<span className={styles.arrow} aria-hidden="true">
													→
												</span>
											</Link>
										) : (
											<span className={styles.plain}>{skill.label}</span>
										)}
									</li>
								)
							})}
						</ul>
					</li>
				))}
			</ul>
		</div>
	)
}
