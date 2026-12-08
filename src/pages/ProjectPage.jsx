import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getContextLabel, PAGE_SECTIONS } from '../content/projectLabels'
import { SECTIONS } from '../content/sections'
import { TECHNOLOGIES } from '../data/technologies'
import { useMode } from '../mode/ModeContext'
import { projectPath, projectsPath } from '../components/projectPaths'
import { useTagParam } from '../components/useTagParam'
import { getProjectPage } from '../services/projectsService'
import ProjectLoading from './ProjectLoading'
import styles from './ProjectPage.module.css'

const projectsSection = SECTIONS.find((section) => section.id === 'projets')
const chapterNumber = SECTIONS.indexOf(projectsSection) + 1

/** One project, in detail: /projets/:slug */
export default function ProjectPage() {
	const { slug } = useParams()
	// The list's filter, if the visitor came from a filtered list: kept on every link of the page
	const [activeTag] = useTagParam()
	const { isAdventure } = useMode()
	// The address this page answers: the slug, and the filter that picks the neighbours
	const path = projectPath(slug, activeTag)
	// What the page shows, one of:
	//   { status: 'loading' }                                  before the first answer
	//   { status: 'not-found', path }
	//   { status: 'loaded', path, project, previous, next }    (what getProjectPage returns)
	// The answer keeps its path: when the URL moves on, the render sees the page is stale.
	const [page, setPage] = useState({ status: 'loading' })

	useEffect(() => {
		let isCurrent = true
		getProjectPage(slug, activeTag).then((result) => {
			if (!isCurrent) return
			if (result === null) {
				setPage({ status: 'not-found', path })
			} else {
				setPage({ status: 'loaded', path, ...result })
			}
		})

		return () => {
			isCurrent = false
		}
	}, [slug, activeTag, path])

	const backLabel = isAdventure ? 'Retour au panneau de la guilde' : 'Retour aux projets'
	const backLink = (
		<Link to={projectsPath(activeTag)} className={styles.back}>
			<span aria-hidden="true">← </span>
			{backLabel}
		</Link>
	)

	// Still loading, or the page belongs to the project we just left ("Projet suivant")
	if (page.status === 'loading' || page.path !== path) {
		return <ProjectLoading />
	}

	if (page.status === 'not-found') {
		return (
			<section aria-labelledby="project-title" className={styles.page}>
				<title>Projet introuvable · Rémy Lagarre</title>
				<meta name="robots" content="noindex" />
				<h1 id="project-title" className={styles.title}>
					Projet introuvable
				</h1>
				<p>Aucun projet ne porte ce nom. Il a peut-être changé d'adresse.</p>
				{backLink}
			</section>
		)
	}

	const { project, previous, next } = page
	const links = [
		{ label: 'Voir le code', url: project.links.github },
		{ label: 'Voir la démo', url: project.links.demo },
	].filter((link) => link.url)
	const sections = PAGE_SECTIONS.filter((section) => project[section.field])
	const screenshots = [
		...project.screenshots.desktop.map((shot) => ({ ...shot, device: 'desktop' })),
		...project.screenshots.mobile.map((shot) => ({ ...shot, device: 'mobile' })),
	]

	return (
		<article
			aria-labelledby="project-title"
			className={`${styles.page} ${isAdventure ? styles.quest : ''}`}
		>
			{/* React 19 moves <title> into the <head>: the browser tab shows the project */}
			<title>{`${project.title} · Rémy Lagarre`}</title>
			{backLink}

			<header className={styles.intro}>
				{isAdventure && (
					<p className={styles.eyebrow}>
						Chapitre {chapterNumber} · {projectsSection.scene} · Le récit d'une quête
					</p>
				)}
				<p className={styles.context}>{getContextLabel(project.context, isAdventure)}</p>
				<h1 id="project-title" className={styles.title}>
					{project.title}
				</h1>
				<p className={styles.summary}>{project.summary}</p>
				<ul className={styles.technologies} aria-label="Technologies">
					{project.technologies.map((id) => (
						<li key={id} className={styles.technology}>
							{TECHNOLOGIES[id]?.label ?? id}
						</li>
					))}
				</ul>
				{links.length > 0 && (
					<ul className={styles.actions}>
						{links.map((link, index) => (
							<li key={link.label}>
								<a
									href={link.url}
									className={index === 0 ? styles.primary : styles.secondary}
								>
									{link.label}
									<span aria-hidden="true"> ↗</span>
								</a>
							</li>
						))}
					</ul>
				)}
			</header>

			{screenshots.length > 0 && (
				<section aria-label="Captures" className={styles.screenshots}>
					{screenshots.map((shot) => (
						<figure key={shot.src} className={styles[shot.device]}>
							<img
								src={shot.src}
								alt={shot.alt}
								width={shot.width}
								height={shot.height}
								loading="lazy"
							/>
							{shot.caption && <figcaption>{shot.caption}</figcaption>}
						</figure>
					))}
				</section>
			)}

			{sections.length > 0 && (
				<div className={styles.texts}>
					{sections.map((section) => (
						<section
							key={section.field}
							aria-labelledby={`${section.field}-title`}
							className={styles.text}
						>
							<h2 id={`${section.field}-title`} className={styles.textTitle}>
								{isAdventure ? section.adventure : section.direct}
							</h2>
							<p>{project[section.field]}</p>
						</section>
					))}
				</div>
			)}

			<nav aria-label="Autres projets" className={styles.neighbours}>
				{previous && (
					<Link to={projectPath(previous.slug, activeTag)} className={styles.previous}>
						<span className={styles.neighbourLabel}>
							{isAdventure ? 'Quête précédente' : 'Projet précédent'}
						</span>
						<span className={styles.neighbourTitle}>
							<span aria-hidden="true">← </span>
							{previous.title}
						</span>
					</Link>
				)}
				{next && (
					<Link to={projectPath(next.slug, activeTag)} className={styles.next}>
						<span className={styles.neighbourLabel}>
							{isAdventure ? 'Quête suivante' : 'Projet suivant'}
						</span>
						<span className={styles.neighbourTitle}>
							{next.title}
							<span aria-hidden="true"> →</span>
						</span>
					</Link>
				)}
			</nav>

			{backLink}
		</article>
	)
}
