import { PROFILE } from '../content/profile'
import { useMode } from '../mode/ModeContext'
import { formatPeriod } from '../utils/formatPeriod'
import styles from './ProfileChapter.module.css'

/**
 * Chapter 2, the profile (#71, docs/design.md "Profil"): the photo, the presentation, the
 * "open to opportunities" badge, then the journey as a timeline, from the most recent.
 * The same content in both modes; in adventure mode the photo is a gold medallion and the
 * journey a parchment chronicle.
 */
export default function ProfileChapter() {
	const { isAdventure } = useMode()
	const { photo, intro, opportunities, journey, engagements } = PROFILE

	return (
		<div className={isAdventure ? styles.adventure : styles.direct}>
			<div className={styles.who}>
				<img
					className={styles.photo}
					src={photo.src}
					alt={photo.alt}
					width="640"
					height="640"
					loading="lazy"
				/>
				<div className={styles.about}>
					<p className={styles.intro}>{intro}</p>
					<div className={styles.badge}>
						<h3 className={styles.badgeTitle}>{opportunities.title}</h3>
						<ul className={styles.badgeLines}>
							{opportunities.lines.map((line) => (
								<li key={line.strong + line.text}>
									{line.strong && <strong>{line.strong}</strong>}
									{line.text}
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>

			<div className={styles.journey}>
				<h3 id="journey-title" className={styles.journeyTitle}>
					{isAdventure ? PROFILE.journeyTitle.adventure : PROFILE.journeyTitle.direct}
				</h3>
				{/* Named by its title: "Parcours, liste, 6 éléments" for a screen reader */}
				<ol className={styles.timeline} aria-labelledby="journey-title">
					{journey.map((step) => (
						<li
							key={step.name}
							className={styles.step}
							data-dev={step.dev || undefined}
						>
							<span className={styles.period}>
								{formatPeriod(step.start, step.end)}
							</span>
							<span className={styles.rail} aria-hidden="true">
								<span className={styles.dot} />
							</span>
							<div className={styles.body}>
								<p className={styles.name}>{step.name}</p>
								{step.detail && <p className={styles.detail}>{step.detail}</p>}
								<p className={styles.kept}>
									<span className={styles.keptLabel}>{PROFILE.keptLabel} : </span>
									{step.kept}
								</p>
							</div>
						</li>
					))}
				</ol>

				<div className={styles.engagement}>
					<h4 className={styles.engagementTitle}>{PROFILE.engagementTitle}</h4>
					<ul>
						{engagements.map((engagement) => (
							<li key={engagement}>{engagement}</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	)
}
