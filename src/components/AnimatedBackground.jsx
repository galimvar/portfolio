import styles from './AnimatedBackground.module.css'

/**
 * Deterministic pseudo-random generator (Park-Miller).
 * Same seed, same sequence: the sky looks identical on every visit and every render,
 * instead of stars jumping around each time React renders.
 */
function createRandom(seed) {
	let value = seed
	return () => {
		value = (value * 16807) % 2147483647
		return (value - 1) / 2147483646
	}
}

const random = createRandom(42)

// Computed once when the module loads, not on every render
const STARS = Array.from({ length: 70 }, (_, index) => ({
	id: index,
	top: random() * 100,
	left: random() * 100,
	size: 1 + random() * 2,
	// Each star gets its own rhythm, read by the CSS animation through custom properties
	delay: random() * 6,
	duration: 3 + random() * 4,
}))

/** Starry night with drifting mist, shown behind the page in adventure mode. */
export default function AnimatedBackground() {
	return (
		<div className={styles.sky} aria-hidden="true" data-testid="animated-background">
			{STARS.map((star) => (
				<span
					key={star.id}
					className={styles.star}
					style={{
						top: `${star.top}%`,
						left: `${star.left}%`,
						width: `${star.size}px`,
						height: `${star.size}px`,
						'--delay': `${star.delay}s`,
						'--duration': `${star.duration}s`,
					}}
				/>
			))}
			<div className={`${styles.mist} ${styles.mistFar}`} />
			<div className={`${styles.mist} ${styles.mistNear}`} />
		</div>
	)
}
