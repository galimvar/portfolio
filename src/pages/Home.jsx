import NextChapter from '../components/NextChapter'
import ProfileChapter from '../components/ProfileChapter'
import SkillsChapter from '../components/SkillsChapter'
import ContactChapter from '../components/ContactChapter'
import FaqChapter from '../components/FaqChapter'
import ProjectList from '../components/ProjectList'
import SecretObject from '../components/SecretObject'
import { SECTIONS } from '../content/sections'
import { useMode } from '../mode/ModeContext'
import styles from './Home.module.css'

/** The content of each chapter written so far; the others wait for theirs (v0.6) */
const CHAPTERS = {
	profil: <ProfileChapter />,
	competences: <SkillsChapter />,
	projets: <ProjectList />,
	faq: <FaqChapter />,
	contact: <ContactChapter />,
}

export default function Home() {
	const { isAdventure } = useMode()
	const [welcome, ...otherSections] = SECTIONS

	return (
		<>
			<section id={welcome.id} aria-labelledby="hero-title" className={styles.hero}>
				{isAdventure && (
					<p className={styles.eyebrow}>
						Chapitre 1 · {welcome.scene}, {welcome.place}
					</p>
				)}
				<h1 id="hero-title" className={styles.title}>
					Rémy Lagarre
				</h1>
				<p className={styles.role}>Développeur web fullstack junior</p>
				<p className={styles.pitch}>
					Plus de 10 ans d'animation, de jeux et d'escape games : j'ai conçu des
					expériences pour les autres. Aujourd'hui, je les code.
				</p>
				<NextChapter next={otherSections[0]} />
				{/* A secret object hides in the inn's decor (docs/design.md, "Objets secrets") */}
				<SecretObject id="luth" />
			</section>

			{otherSections.map((section, index) => (
				<section
					key={section.id}
					id={section.id}
					aria-labelledby={`${section.id}-title`}
					className={styles.section}
				>
					{isAdventure && (
						<p className={styles.eyebrow}>
							Chapitre {index + 2} · {section.place}
						</p>
					)}
					<h2 id={`${section.id}-title`} className={styles.sectionTitle}>
						{isAdventure ? section.scene : section.label}
					</h2>
					{CHAPTERS[section.id] ?? <p className={styles.placeholder}>Contenu à venir.</p>}
					{/* The last chapter is an open ending: no next one */}
					{otherSections[index + 1] && <NextChapter next={otherSections[index + 1]} />}
				</section>
			))}
		</>
	)
}
