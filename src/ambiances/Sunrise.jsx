import { seededRandom } from '../utils/seededRandom'
import { SUNRISE_PAINTING } from './sunrisePainting'
import painting from './painting.module.css'
import styles from './Sunrise.module.css'

const random = seededRandom(17)
const between = (min, max) => min + random() * (max - min)

// Drawn once when the module loads: the same twinkling at every visit
const { sky } = SUNRISE_PAINTING
const STARS = Array.from({ length: 30 }, (_, index) => ({
	id: index,
	x: between(sky.left, sky.right),
	y: between(sky.top, sky.bottom),
	duration: between(2.5, 6),
	delay: between(0, 6),
}))

/**
 * The village gate (chapter 6, #17): the open end of the adventure. Seen from behind the open
 * gate, a path winds through the bocage to the horizon. On arriving, it is night: the stars
 * twinkle, the gate's lanterns flicker. Then the sun rises: the night painting fades out over
 * the dawn one, once, in a few seconds (CSS only). At dawn, the sun's light breathes and a
 * morning mist drifts over the meadows.
 */
export default function Sunrise() {
	const { width, height } = SUNRISE_PAINTING.size
	const { sun, meadows } = SUNRISE_PAINTING
	return (
		<div className={painting.frame}>
			<div
				className={painting.box}
				style={{
					'--ratio': width / height,
					'--phone-focus-x': SUNRISE_PAINTING.phoneFocusX,
				}}
			>
				{/* Dawn, underneath: revealed as the night fades out */}
				<img
					className={styles.painting}
					src={SUNRISE_PAINTING.dawn}
					alt=""
					width={width}
					height={height}
				/>
				<span className={styles.sun} style={{ left: `${sun.x}%`, top: `${sun.y}%` }} />
				<div
					className={styles.mist}
					style={{
						left: `${meadows.left}%`,
						top: `${meadows.top}%`,
						width: `${meadows.width}%`,
						height: `${meadows.height}%`,
					}}
				/>

				{/* Night, on top, with its stars and lit lanterns: it fades out as a whole */}
				<div className={styles.night} data-testid="night">
					<img
						className={styles.painting}
						src={SUNRISE_PAINTING.night}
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
					{SUNRISE_PAINTING.lanterns.map((lantern, index) => (
						<span
							key={lantern.id}
							className={styles.lantern}
							style={{
								left: `${lantern.x}%`,
								top: `${lantern.y}%`,
								width: `${lantern.size}%`,
								'--delay': `${index * -0.8}s`,
							}}
						/>
					))}
				</div>
			</div>

			{/* Over the painting, under the text: a shade where the text lives */}
			<div className={styles.veil} />
		</div>
	)
}
