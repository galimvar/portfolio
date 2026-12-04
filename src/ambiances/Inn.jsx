import { useCallback, useRef } from 'react'
import { useSecrets } from '../adventure/SecretsContext'
import { usePointer } from '../hooks/usePointer'
import { seededRandom } from '../utils/seededRandom'
import { INN_PAINTING } from './innPainting'
import styles from './Inn.module.css'
import painting from './painting.module.css'

/** Distance (px) under which the table's candle starts to feel the pointer */
const REACH_RADIUS = 260

const random = seededRandom(42)
const between = (min, max) => min + random() * (max - min)

// Drawn once when the module loads, not at every render: the same sky and the same dust
const { sky, dust } = INN_PAINTING
const STARS = Array.from({ length: 30 }, (_, index) => ({
	id: index,
	x: between(sky.left, sky.right),
	y: between(sky.top, sky.bottom),
	duration: between(2.5, 6),
	delay: between(0, 6),
}))
const MOTES = Array.from({ length: 26 }, (_, index) => ({
	id: index,
	x: between(dust.left, dust.right),
	y: between(dust.top, dust.bottom),
	duration: between(9, 17),
	delay: between(0, 12),
	drift: between(-40, 40),
}))
const FLAME_RHYTHMS = INN_PAINTING.flames.map(() => ({
	duration: between(1.4, 2.8),
	delay: between(0, 2),
}))

/** Places a piece of the painting, in % of it */
const at = ({ left, top, width, height }) => ({
	left: `${left}%`,
	top: `${top}%`,
	width: `${width}%`,
	height: `${height}%`,
})

/**
 * The inn (chapter 1, #92): the bard's corner and the window on the road, a painting brought
 * to life by layers of light. The flames flicker, the stars and the village's windows
 * twinkle, dust rises in the candlelight, and the candle on the table feels the pointer.
 *
 * The lute is a piece cut out of the painting: drawn here until it is won, then gone from
 * the inn. Its button is not here: the whole decor is hidden from screen readers
 * (AmbianceStage), see the hiding place in Home.
 */
export default function Inn() {
	const { isFound } = useSecrets()
	const tableFlameRef = useRef(null)

	// No React state: the agitation is a CSS variable (--agitation), read by the flame's glow
	const handlePointer = useCallback(({ x, y }) => {
		const flame = tableFlameRef.current
		if (!flame) return
		const rect = flame.getBoundingClientRect()
		const distance = Math.hypot(
			x - (rect.left + rect.width / 2),
			y - (rect.top + rect.height / 2),
		)
		const agitation = Math.max(0, 1 - distance / REACH_RADIUS)
		flame.style.setProperty('--agitation', agitation.toFixed(2))
	}, [])
	usePointer(handlePointer)

	const { width, height } = INN_PAINTING.size
	return (
		<div className={painting.frame}>
			<div className={painting.box} style={{ '--ratio': width / height }}>
				<img
					className={styles.painting}
					src={INN_PAINTING.image}
					alt=""
					width={width}
					height={height}
				/>

				{!isFound('luth') && (
					<img
						className={painting.piece}
						style={at(INN_PAINTING.lute.layer)}
						src={INN_PAINTING.lute.image}
						alt=""
						data-piece="lute"
					/>
				)}

				{/* The firelight on the walls, breathing */}
				<div className={styles.firelight} />

				{/* Through the window: the moon, the stars, the village far away */}
				<span
					className={styles.moon}
					style={{ left: `${INN_PAINTING.moon.x}%`, top: `${INN_PAINTING.moon.y}%` }}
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
				{INN_PAINTING.village.map((light) => (
					<span
						key={`${light.x}-${light.y}`}
						className={styles.villageLight}
						style={{ left: `${light.x}%`, top: `${light.y}%` }}
					/>
				))}

				{INN_PAINTING.flames.map((flame, index) => (
					<span
						key={flame.id}
						ref={flame.isNearPointer ? tableFlameRef : undefined}
						className={styles.flame}
						style={{
							left: `${flame.x}%`,
							top: `${flame.y}%`,
							width: `${flame.size}%`,
							'--duration': `${FLAME_RHYTHMS[index].duration}s`,
							'--delay': `-${FLAME_RHYTHMS[index].delay}s`,
						}}
					/>
				))}

				{MOTES.map((mote) => (
					<span
						key={mote.id}
						className={styles.mote}
						style={{
							left: `${mote.x}%`,
							top: `${mote.y}%`,
							'--duration': `${mote.duration}s`,
							'--delay': `-${mote.delay}s`,
							'--drift': `${mote.drift}px`,
						}}
					/>
				))}
			</div>

			{/* Over the painting, under the text: a shade where the text lives */}
			<div className={styles.veil} />
		</div>
	)
}
