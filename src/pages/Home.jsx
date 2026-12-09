import NextChapter from '../components/NextChapter'
import ProfileChapter from '../components/ProfileChapter'
import SkillsChapter from '../components/SkillsChapter'
import ContactChapter from '../components/ContactChapter'
import FaqChapter from '../components/FaqChapter'
import ProjectList from '../components/ProjectList'
import PaintedHidingPlace from '../components/PaintedHidingPlace'
import { useOutletContext } from 'react-router-dom'
import { INN_PAINTING } from '../ambiances/innPainting'
import { TOWER_PAINTING } from '../ambiances/towerPainting'
import { getAmbianceName } from '../ambiances/registry'
import { SECTION_IDS, SECTIONS } from '../content/sections'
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
	// The chapters discovered so far (Layout). All of them in direct access, or without Layout
	const outlet = useOutletContext()
	const discovered = outlet?.discovered ?? SECTION_IDS
	// The chapter being read (Layout), whose decor is on screen in the adventure
	const activeSectionId = outlet?.activeSectionId ?? null

	// The lute's button only makes sense while the inn's painting is the decor on screen:
	// the decor follows the chapter being read (AmbianceStage, getAmbianceName).
	// Tests: src/components/SecretObjects.test.jsx, "the lute, in the inn's painting"
	const isLuteFindable = getAmbianceName(activeSectionId) === 'inn'
	// The same for the cube, in the tower's painting
	const isCubeFindable = getAmbianceName(activeSectionId) === 'tower'
	const [welcome, ...otherSections] = SECTIONS
	// The road goes on beyond the last chapter discovered, until the last one is
	const lastDiscovered = discovered.at(-1)
	const isRoadOpen = isAdventure && lastDiscovered !== SECTION_IDS.at(-1)

	return (
		<>
			<section
				id={welcome.id}
				aria-labelledby="hero-title"
				className={styles.hero}
				// Reached by a link: takes the focus, outside the Tab order (useScrollToHash)
				tabIndex={-1}
			>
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
					Plus de dix ans d’animation, de jeux et d’escape games : j’ai conçu des
					expériences pour les autres. Aujourd’hui, je les code.
				</p>
				<NextChapter next={otherSections[0]} />
				{/* The lute hides in the inn's painting (docs/design.md, "Objets secrets") */}
				{isLuteFindable && (
					<PaintedHidingPlace
						size={INN_PAINTING.size}
						objectId="luth"
						area={INN_PAINTING.lute.hotspot}
					/>
				)}
			</section>

			{otherSections.map((section, index) => (
				<section
					key={section.id}
					id={section.id}
					aria-labelledby={`${section.id}-title`}
					className={styles.section}
					tabIndex={-1}
					// Not discovered yet: neither seen nor read, until the visitor goes there
					hidden={!discovered.includes(section.id)}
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
					{/* The cube hides in the tower's painting (docs/design.md, "Objets secrets") */}
					{section.id === 'competences' && isCubeFindable && (
						<PaintedHidingPlace
							size={TOWER_PAINTING.size}
							objectId="cube"
							area={TOWER_PAINTING.cube.hotspot}
							phoneFocusX={TOWER_PAINTING.phoneFocusX}
						/>
					)}
					{/* The last chapter is an open ending: no next one */}
					{otherSections[index + 1] && <NextChapter next={otherSections[index + 1]} />}
				</section>
			))}

			{isRoadOpen && <MistyRoad />}
		</>
	)
}

/**
 * Below the last chapter discovered, in the adventure: a road of gold dots that fades away
 * into the unknown. Nothing to click: the way on is the "Chapitre suivant" just above.
 */
function MistyRoad() {
	return (
		<div className={styles.road}>
			<svg aria-hidden="true" className={styles.roadPath} viewBox="0 0 300 160">
				{/* The dots fade out along the way: the road gets lost, with no mist drawn */}
				<defs>
					<linearGradient id="road-fade" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0" stopColor="currentColor" />
						<stop offset="1" stopColor="currentColor" stopOpacity="0" />
					</linearGradient>
				</defs>
				<path
					d="M10 0 C 30 50, 120 40, 150 80 S 230 120, 260 160"
					stroke="url(#road-fade)"
				/>
			</svg>
			<p className={styles.roadText}>La route continue, au-delà de la brume…</p>
		</div>
	)
}
