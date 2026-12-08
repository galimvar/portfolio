import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../utils/prefersReducedMotion'
import { seededRandom } from '../utils/seededRandom'
import { ORACLE_PAINTING } from './oraclePainting'
import { isInTheVoid } from './voidClick'
import painting from './painting.module.css'
import styles from './Oracle.module.css'

/** The most shooting stars in the sky at once: a burst of clicks does not fill it */
const MAX_SHOOTING_STARS = 3

const random = seededRandom(12)
const between = (min, max) => min + random() * (max - min)

// Drawn once when the module loads: the same twinkling at every visit
const { sky } = ORACLE_PAINTING
const STARS = Array.from({ length: 34 }, (_, index) => ({
	id: index,
	x: between(sky.left, sky.right),
	y: between(sky.top, sky.bottom),
	duration: between(2.5, 6),
	delay: between(0, 6),
}))

/**
 * The oracle's temple (chapter 5, #12): an open-air temple on the edge of a cliff, at night,
 * under the Milky Way. The stars twinkle, the constellation of curly braces glows, the sea of
 * mist drifts in the valley, the incense smokes on the tripod and the basin shimmers.
 *
 * The oracle answers with a shooting star: across the sky when a question opens, and from
 * the very spot of a click (or a tap) in the void (voidClick.js).
 */
export default function Oracle() {
	const [shootingStars, setShootingStars] = useState([])
	const nextId = useRef(0)

	const launch = useCallback((x, y) => {
		const id = nextId.current++
		setShootingStars((stars) =>
			stars.length >= MAX_SHOOTING_STARS ? stars : [...stars, { id, x, y }],
		)
	}, [])
	const land = (id) => setShootingStars((stars) => stars.filter((star) => star.id !== id))

	useEffect(() => {
		if (prefersReducedMotion()) return

		function handleClick(event) {
			if (isInTheVoid(event.target)) launch(event.clientX, event.clientY)
		}
		// A question of the chapter opens: a shooting star crosses the sky, high on the right.
		// "toggle" does not bubble: it is heard on its way down (capture)
		function handleToggle(event) {
			const question = event.target
			if (question.open && question.closest('#faq')) {
				launch(
					window.innerWidth * (0.5 + Math.random() * 0.35),
					window.innerHeight * (0.05 + Math.random() * 0.2),
				)
			}
		}

		window.addEventListener('click', handleClick)
		document.addEventListener('toggle', handleToggle, true)
		return () => {
			window.removeEventListener('click', handleClick)
			document.removeEventListener('toggle', handleToggle, true)
		}
	}, [launch])

	const { width, height } = ORACLE_PAINTING.size
	const { tripod, basin, valley } = ORACLE_PAINTING
	return (
		<div className={painting.frame}>
			<div
				className={painting.box}
				style={{
					'--ratio': width / height,
					'--phone-focus-x': ORACLE_PAINTING.phoneFocusX,
				}}
			>
				<img
					className={styles.painting}
					src={ORACLE_PAINTING.image}
					alt=""
					width={width}
					height={height}
				/>

				{STARS.map((star) => (
					<span
						key={star.id}
						className={styles.star}
						style={{
							left: `${star.x}%`,
							top: `${star.y}%`,
							'--duration': `${star.duration}s`,
							'--delay': `-${star.delay}s`,
						}}
					/>
				))}

				{ORACLE_PAINTING.constellation.map((star, index) => (
					<span
						key={`${star.x}-${star.y}`}
						className={styles.braceStar}
						style={{
							left: `${star.x}%`,
							top: `${star.y}%`,
							'--delay': `${index * -0.35}s`,
						}}
					/>
				))}

				{/* The sea of mist: two layers, the nearer one drifting faster (parallax) */}
				{['far', 'near'].map((layer) => (
					<div
						key={layer}
						className={styles.mist}
						data-layer={layer}
						style={{
							left: `${valley.left}%`,
							top: `${valley.top}%`,
							width: `${valley.width}%`,
							height: `${valley.height}%`,
						}}
					/>
				))}

				<span
					className={styles.fire}
					style={{ left: `${tripod.x}%`, top: `${tripod.y}%` }}
				/>
				{[0, 1, 2].map((wisp) => (
					<span
						key={wisp}
						className={styles.smoke}
						style={{
							left: `${tripod.x}%`,
							top: `${tripod.y}%`,
							'--delay': `${wisp * -2.4}s`,
						}}
					/>
				))}

				{ORACLE_PAINTING.candles.map((candle, index) => (
					<span
						key={candle.id}
						className={styles.candle}
						style={{
							left: `${candle.x}%`,
							top: `${candle.y}%`,
							width: `${candle.size}%`,
							'--delay': `${index * -0.9}s`,
						}}
					/>
				))}

				<span
					className={styles.shimmer}
					style={{ left: `${basin.x}%`, top: `${basin.y}%` }}
				/>
			</div>

			{/* Over the painting, under the text: a shade where the text lives */}
			<div className={styles.veil} />

			{/* The shooting stars, in the screen's own place: they start where the click was */}
			{shootingStars.map((star) => (
				<span
					key={star.id}
					className={styles.shootingStar}
					style={{ left: star.x, top: star.y }}
					data-shooting-star
				>
					<span className={styles.streak} onAnimationEnd={() => land(star.id)} />
				</span>
			))}
		</div>
	)
}
