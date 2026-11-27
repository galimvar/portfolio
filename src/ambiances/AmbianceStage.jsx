import { Suspense } from 'react'
import { AMBIANCE_COMPONENTS, getAmbianceName } from './registry'
import styles from './AmbianceStage.module.css'

/**
 * Fixed decor behind the page, showing the ambiance of the current chapter.
 *
 * @param {{ chapterId: string | null }} props - the chapter being played.
 *   Today it comes from the section being read (useActiveSection). Once the map
 *   voyage exists (v0.5), the voyage will provide it instead: this component won't change.
 */
export default function AmbianceStage({ chapterId }) {
	const name = getAmbianceName(chapterId)
	const Ambiance = AMBIANCE_COMPONENTS[name]

	return (
		<div
			className={styles.stage}
			aria-hidden="true"
			data-testid="ambiance"
			data-ambiance={name}
		>
			<Suspense fallback={null}>
				{/* `key` remounts the decor on change, which replays the fade-in */}
				<div key={name} className={styles.scene}>
					<Ambiance />
				</div>
			</Suspense>
		</div>
	)
}
