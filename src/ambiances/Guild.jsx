import { useCallback, useEffect, useRef } from 'react'
import { usePointer } from '../hooks/usePointer'
import { seededRandom } from '../utils/seededRandom'
import { GUILD_PAINTING } from './guildPainting'
import { nextHeat } from './torchHeat'
import painting from './painting.module.css'
import styles from './Guild.module.css'

/** Distance (px) under which a torch starts to feel the pointer */
const REACH_RADIUS = 280

/** Under this heat, a torch with no pointer near it is quiet again: the frames can stop */
const QUIET_HEAT = 0.002

const random = seededRandom(15)
const between = (min, max) => min + random() * (max - min)

/** The embers of a torch: drawn once when the module loads, the same at every visit */
const drawEmbers = (count) =>
	Array.from({ length: count }, (_, index) => ({
		id: index,
		x: between(-18, 18),
		drift: between(-45, 45),
		duration: between(2.2, 3.8),
		delay: between(0, 4),
	}))
// Always flying, and more when the torch flares up
const EMBERS = GUILD_PAINTING.torches.map(() => ({ calm: drawEmbers(6), flare: drawEmbers(10) }))

/** How much a torch feels the pointer: 1 on its flame, 0 at REACH_RADIUS or further */
function proximity(torch, pointer) {
	if (!pointer) return 0
	const rect = torch.getBoundingClientRect()
	const distance = Math.hypot(
		pointer.x - (rect.left + rect.width / 2),
		pointer.y - (rect.top + rect.height / 2),
	)
	return Math.max(0, 1 - distance / REACH_RADIUS)
}

/**
 * The guild (chapter 4, #15): the quest wall of the adventurers' guild, at night. The
 * projects' cards seem pinned on its board. Two wall torches frame it: their flames sway and
 * their embers fly up, on the edges of the screen. A torch flares up when the pointer (or the
 * finger) comes close, and calms down slowly once it has gone (torchHeat.js).
 */
export default function Guild() {
	const torchRefs = useRef([])
	const heats = useRef(GUILD_PAINTING.torches.map(() => 0))
	const pointer = useRef(null)
	const frame = useRef(null)
	const lastTime = useRef(null)

	// One step of the heat, once per frame while a torch is warm or the pointer is near one.
	// No React state: the heat is a CSS variable (--heat), read by the flame and the embers
	const step = useCallback(function step(time) {
		const elapsed = lastTime.current === null ? 0 : time - lastTime.current
		lastTime.current = time
		let isWarm = false
		torchRefs.current.forEach((torch, index) => {
			if (!torch) return
			const target = proximity(torch, pointer.current)
			const heat = nextHeat(heats.current[index], { target, elapsed })
			heats.current[index] = heat
			torch.style.setProperty('--heat', heat.toFixed(3))
			if (target > 0 || heat > QUIET_HEAT) isWarm = true
		})
		if (isWarm) {
			frame.current = requestAnimationFrame(step)
		} else {
			frame.current = null
			lastTime.current = null
		}
	}, [])

	const handlePointer = useCallback(
		(point) => {
			pointer.current = point
			if (frame.current === null) frame.current = requestAnimationFrame(step)
		},
		[step],
	)
	usePointer(handlePointer)
	useEffect(() => () => cancelAnimationFrame(frame.current), [])

	const { width, height } = GUILD_PAINTING.size
	return (
		<div className={painting.frame}>
			<div
				className={painting.box}
				style={{ '--ratio': width / height, '--phone-focus-x': GUILD_PAINTING.phoneFocusX }}
			>
				<img
					className={styles.painting}
					src={GUILD_PAINTING.image}
					alt=""
					width={width}
					height={height}
				/>

				{GUILD_PAINTING.torches.map((torch, index) => (
					<div
						key={torch.id}
						ref={(element) => {
							torchRefs.current[index] = element
						}}
						className={styles.torch}
						style={{ left: `${torch.x}%`, top: `${torch.y}%`, width: `${torch.size}%` }}
					>
						<span className={styles.glow} style={{ '--delay': `${index * -0.7}s` }} />
						<span className={styles.blaze} />
						<Embers embers={EMBERS[index].calm} />
						<div className={styles.flareEmbers}>
							<Embers embers={EMBERS[index].flare} />
						</div>
					</div>
				))}
			</div>

			{/* Over the painting, under the text: a shade where the text lives */}
			<div className={styles.veil} />
		</div>
	)
}

/** Embers flying up from a torch's flame, swaying, then going out */
function Embers({ embers }) {
	return embers.map((ember) => (
		<span
			key={ember.id}
			className={styles.ember}
			style={{
				'--x': `${ember.x}px`,
				'--drift': `${ember.drift}px`,
				'--duration': `${ember.duration}s`,
				'--delay': `-${ember.delay}s`,
			}}
		/>
	))
}
