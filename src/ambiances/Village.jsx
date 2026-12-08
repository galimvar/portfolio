import { useCallback, useRef, useState } from 'react'
import { usePointer } from '../hooks/usePointer'
import { seededRandom } from '../utils/seededRandom'
import { shakeBranch } from './leafFall'
import { VILLAGE_PAINTING } from './villagePainting'
import painting from './painting.module.css'
import styles from './Village.module.css'

/** Distance (px) under which a branch starts to feel the pointer */
const REACH_RADIUS = 320

const random = seededRandom(7)
const between = (min, max) => min + random() * (max - min)

// Drawn once when the module loads: the same clouds and the same pollen at every visit
const { sky, meadow } = VILLAGE_PAINTING
const CLOUDS = Array.from({ length: 4 }, (_, index) => ({
	id: index,
	x: between(sky.left, sky.right - 20),
	y: between(sky.top, sky.bottom),
	width: between(14, 24),
	duration: between(70, 110),
	delay: between(0, 60),
}))
const POLLEN = Array.from({ length: 22 }, (_, index) => ({
	id: index,
	x: between(meadow.left, meadow.right),
	y: between(meadow.top, meadow.bottom),
	duration: between(7, 13),
	delay: between(0, 10),
	drift: between(-50, 50),
}))

const BRANCHES = ['left', 'right']

/**
 * A falling leaf: its picture, where it leaves the branch and how it drifts, all read from
 * its id, so a leaf keeps its look from one render to the next
 */
function leafLook(id) {
	return {
		image: VILLAGE_PAINTING.leaves[id % VILLAGE_PAINTING.leaves.length],
		x: 30 + (id % 37),
		y: 25 + ((id * 7) % 35),
		drift: ((id * 37) % 160) - 80,
		spin: ((id * 53) % 540) - 270,
	}
}

/**
 * The home village (chapter 2, #16): a village of the bocage at the end of the afternoon.
 * Clouds drift, birds fly by, pollen floats in the golden light. Two oak branches hang from
 * the top corners of the screen: they sway in the wind, harder when the pointer (or the
 * finger) comes close, and lose leaves when it shakes them (leafFall.js).
 */
export default function Village() {
	const branchRefs = useRef({})
	const [falling, setFalling] = useState({ left: [], right: [] })

	const handlePointer = useCallback(({ x, y }) => {
		const now = performance.now()
		const agitations = {}
		for (const side of BRANCHES) {
			const branch = branchRefs.current[side]
			if (!branch) continue
			const rect = branch.getBoundingClientRect()
			// The distance to the branch's box: 0 inside it
			const dx = Math.max(rect.left - x, 0, x - rect.right)
			const dy = Math.max(rect.top - y, 0, y - rect.bottom)
			agitations[side] = Math.max(0, 1 - Math.hypot(dx, dy) / REACH_RADIUS)
			// No React state for the sway: a CSS variable, read by the animation
			branch.style.setProperty('--agitation', agitations[side].toFixed(2))
		}
		setFalling((previous) => {
			const left = shakeBranch(previous.left, { now, agitation: agitations.left ?? 0 })
			const right = shakeBranch(previous.right, { now, agitation: agitations.right ?? 0 })
			// The same object when nothing changed: React skips the render
			return left === previous.left && right === previous.right ? previous : { left, right }
		})
	}, [])
	usePointer(handlePointer)

	const { width, height } = VILLAGE_PAINTING.size
	return (
		<div className={painting.frame}>
			<div className={`${painting.box} ${styles.box}`} style={{ '--ratio': width / height }}>
				<img
					className={styles.painting}
					src={VILLAGE_PAINTING.image}
					alt=""
					width={width}
					height={height}
				/>
				<span
					className={styles.sun}
					style={{
						left: `${VILLAGE_PAINTING.sun.x}%`,
						top: `${VILLAGE_PAINTING.sun.y}%`,
					}}
				/>
				{CLOUDS.map((cloud) => (
					<span
						key={cloud.id}
						className={styles.cloud}
						style={{
							left: `${cloud.x}%`,
							top: `${cloud.y}%`,
							width: `${cloud.width}%`,
							'--duration': `${cloud.duration}s`,
							'--delay': `-${cloud.delay}s`,
						}}
					/>
				))}
				{POLLEN.map((grain) => (
					<span
						key={grain.id}
						className={styles.pollen}
						style={{
							left: `${grain.x}%`,
							top: `${grain.y}%`,
							'--duration': `${grain.duration}s`,
							'--delay': `-${grain.delay}s`,
							'--drift': `${grain.drift}px`,
						}}
					/>
				))}
			</div>

			<div className={styles.veil} />

			{/* Two flocks, now and then, high in the sky */}
			<Flock className={styles.flockHigh} />
			<Flock className={styles.flockLow} />

			{BRANCHES.map((side) => (
				<div
					key={side}
					ref={(element) => {
						branchRefs.current[side] = element
					}}
					className={styles.branch}
					data-side={side}
				>
					<img
						className={styles.branchImage}
						src={VILLAGE_PAINTING.branch.image}
						alt=""
						width={VILLAGE_PAINTING.branch.width}
						height={VILLAGE_PAINTING.branch.height}
					/>
					{/* Two leaves fall on their own, now and then */}
					<img className={styles.idleLeaf} src={VILLAGE_PAINTING.leaves[0]} alt="" />
					<img className={styles.idleLeaf} src={VILLAGE_PAINTING.leaves[3]} alt="" />
					{falling[side].map((leaf) => {
						const look = leafLook(leaf.id)
						return (
							<img
								key={leaf.id}
								className={styles.fallingLeaf}
								src={look.image}
								alt=""
								data-leaf
								style={{
									left: `${look.x}%`,
									top: `${look.y}%`,
									'--drift': `${look.drift}px`,
									'--spin': `${look.spin}deg`,
								}}
							/>
						)
					})}
				</div>
			))}
		</div>
	)
}

/** A few birds, drawn as a stroke each, flying across the sky */
function Flock({ className }) {
	return (
		<svg className={`${styles.flock} ${className}`} viewBox="0 0 120 40" aria-hidden="true">
			{[
				[10, 20, 1],
				[34, 10, 0.8],
				[52, 26, 0.9],
				[78, 14, 0.7],
			].map(([x, y, size]) => (
				// The place in the group's attribute, the wings' beat in CSS on the path:
				// a CSS transform would replace the transform attribute of the same element
				<g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${size})`}>
					<path className={styles.bird} d="M-8 0 Q-4 -5 0 0 Q4 -5 8 0" />
				</g>
			))}
		</svg>
	)
}
