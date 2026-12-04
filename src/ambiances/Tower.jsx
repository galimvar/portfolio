import { useCallback, useRef } from 'react'
import { useSecrets } from '../adventure/SecretsContext'
import { usePointer } from '../hooks/usePointer'
import { seededRandom } from '../utils/seededRandom'
import { RUNE_GLYPHS } from './runeGlyphs'
import { runeGlows } from './runeGlow'
import { TOWER_PAINTING } from './towerPainting'
import painting from './painting.module.css'
import styles from './Tower.module.css'

const random = seededRandom(3)
const between = (min, max) => min + random() * (max - min)

// Drawn once when the module loads: the same dust and the same flames at every visit
const { dust } = TOWER_PAINTING
const MOTES = Array.from({ length: 24 }, (_, index) => ({
	id: index,
	x: between(dust.left, dust.right),
	y: between(dust.top, dust.bottom),
	duration: between(10, 18),
	delay: between(0, 12),
	drift: between(-40, 40),
	// One mote in three is arcane (turquoise), the others are gold
	isArcane: index % 3 === 0,
}))
const FLAME_RHYTHMS = TOWER_PAINTING.flames.map(() => ({
	duration: between(1.4, 2.8),
	delay: between(0, 2),
}))

/** The seal's runes, around a circle of radius RUNE_RADIUS (SVG units, the seal is 200 wide) */
const RUNE_RADIUS = 74

/**
 * The mage's tower (chapter 3, #14): the mage's study, at dusk. The candles flicker, the
 * open grimoire glows, the coffee steams, the coding symbols of the grimoires shine now and
 * then, and magic dust floats in the light. On the window, a seal of runes turns slowly:
 * its runes light up when the pointer (or the finger) passes close to them (runeGlow.js).
 *
 * The puzzle cube is a piece cut out of the painting, like the inn's lute: drawn here until
 * it is won, then gone from the tower. Its button is not here: the whole decor is hidden
 * from screen readers (AmbianceStage), see the hiding place in Home.
 */
export default function Tower() {
	const { isFound } = useSecrets()
	const runeRefs = useRef([])

	// No React state: each rune's glow is a CSS variable (--glow), set once per frame
	const handlePointer = useCallback((pointer) => {
		const runes = runeRefs.current.filter(Boolean)
		const centres = runes.map((rune) => {
			const rect = rune.getBoundingClientRect()
			return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
		})
		runeGlows(centres, pointer).forEach((glow, index) => {
			runes[index].style.setProperty('--glow', glow.toFixed(2))
			runes[index].toggleAttribute('data-lit', glow > 0)
		})
	}, [])
	usePointer(handlePointer)

	const { width, height } = TOWER_PAINTING.size
	const { seal, grimoire, mug, cube } = TOWER_PAINTING
	return (
		<div className={painting.frame}>
			<div
				className={painting.box}
				style={{ '--ratio': width / height, '--phone-focus-x': TOWER_PAINTING.phoneFocusX }}
			>
				<img
					className={styles.painting}
					src={TOWER_PAINTING.image}
					alt=""
					width={width}
					height={height}
				/>

				{!isFound('cube') && (
					<img
						className={painting.piece}
						style={{
							left: `${cube.layer.left}%`,
							top: `${cube.layer.top}%`,
							width: `${cube.layer.width}%`,
							height: `${cube.layer.height}%`,
						}}
						src={cube.image}
						alt=""
						data-piece="cube"
					/>
				)}

				{/* The open grimoire's pages, glowing with their diagrams */}
				<span
					className={styles.grimoire}
					style={{ left: `${grimoire.x}%`, top: `${grimoire.y}%` }}
				/>

				{TOWER_PAINTING.symbols.map((symbol, index) => (
					<span
						key={symbol.id}
						className={styles.symbol}
						style={{
							left: `${symbol.x}%`,
							top: `${symbol.y}%`,
							'--delay': `${index * -3.5}s`,
						}}
					/>
				))}

				{TOWER_PAINTING.flames.map((flame, index) => (
					<span
						key={flame.id}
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

				{/* The coffee's steam: two wisps, one after the other */}
				{[0, 1].map((wisp) => (
					<span
						key={wisp}
						className={styles.steam}
						style={{
							left: `${mug.x}%`,
							top: `${mug.y}%`,
							'--delay': `${wisp * -2.5}s`,
						}}
					/>
				))}

				{MOTES.map((mote) => (
					<span
						key={mote.id}
						className={styles.mote}
						data-arcane={mote.isArcane || undefined}
						style={{
							left: `${mote.x}%`,
							top: `${mote.y}%`,
							'--duration': `${mote.duration}s`,
							'--delay': `-${mote.delay}s`,
							'--drift': `${mote.drift}px`,
						}}
					/>
				))}

				{/* The seal on the window */}
				<div
					className={styles.seal}
					style={{ left: `${seal.x}%`, top: `${seal.y}%`, width: `${seal.size}%` }}
				>
					<span className={styles.sealHalo} />
					<svg
						className={styles.sealDrawing}
						viewBox="-100 -100 200 200"
						aria-hidden="true"
					>
						<g className={styles.outerRing}>
							<circle r="96" className={styles.line} />
							<circle r="88" className={styles.fineLine} />
							<circle r="60" className={styles.fineLine} />
							{RUNE_GLYPHS.map((rune, index) => (
								<g
									key={rune.name}
									ref={(element) => {
										runeRefs.current[index] = element
									}}
									className={styles.rune}
									transform={`rotate(${(index * 360) / RUNE_GLYPHS.length}) translate(0 ${-RUNE_RADIUS})`}
								>
									<path
										className={styles.runeCarved}
										d={rune.path}
										transform="translate(-5 -8)"
									/>
									<path
										className={styles.runeLit}
										d={rune.path}
										transform="translate(-5 -8)"
									/>
								</g>
							))}
						</g>
						{/* A star of two triangles, turning the other way */}
						<g className={styles.innerStar}>
							<circle r="52" className={styles.hidden} />
							<path
								className={styles.arcaneLine}
								d="M0 -52L45 26H-45ZM0 52L-45 -26H45Z"
							/>
							<circle r="14" className={styles.arcaneLine} />
						</g>
					</svg>
				</div>
			</div>

			{/* Over the painting, under the text: a shade where the text lives */}
			<div className={styles.veil} />
		</div>
	)
}
