import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { OPENING_INTRO } from '../content/opening'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { makeFire, measureFire } from '../opening/fireGeometry'
import { useOpeningSequence } from '../opening/useOpeningSequence'
import styles from './OpeningIntro.module.css'

/** Sizes of the screen covered by the dialog (the viewport, scrollbar excluded) */
function measure(dialog) {
	const { width, height } = dialog?.getBoundingClientRect() ?? {}
	// jsdom has no layout: every size is 0 there
	const w = width || window.innerWidth
	const h = height || window.innerHeight
	return { width: w, height: h, ...measureFire(w, h) }
}

/**
 * The adventure's first scene (#18, docs/design.md "Écran d'ouverture", "L'animation"),
 * after the visitor chose the adventure on the opening screen. Loaded on demand: a
 * visitor in direct access never downloads it.
 *
 * Galimvar speaks on a parchment covering the whole screen. On the visitor's click, the
 * rune circle catches fire, and the parchment burns from the circle to the edges, on the
 * first chapter. Every movement is a transform or an opacity: the fire never makes the
 * browser lay out or repaint the page (docs/design.md).
 *
 * @param {{ onDone: (end: { hasBurnt: boolean }) => void }} props - called when the scene is
 *   over (burnt or skipped)
 */
export default function OpeningIntro({ onDone }) {
	const dialogRef = useRef(null)
	const { phase, isCalm, ignite, skip } = useOpeningSequence(onDone)
	const isNarrow = useMediaQuery('(max-width: 40rem)')
	const [size, setSize] = useState(() => measure(null))
	// Drawn at random once per screen width class: the fire does not change while it burns
	const [fire, setFire] = useState(() => ({ isNarrow, ...makeFire(isNarrow) }))
	if (fire.isNarrow !== isNarrow) setFire({ isNarrow, ...makeFire(isNarrow) })

	useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog.open) dialog.showModal()
	}, [])

	// The circle follows the screen while Galimvar speaks; once the fire is lit, it stays put
	useLayoutEffect(() => {
		if (phase !== 'speaking') return
		const update = () => setSize(measure(dialogRef.current))
		update()
		window.addEventListener('resize', update)
		return () => window.removeEventListener('resize', update)
	}, [phase])

	function handleCancel(event) {
		// Escape would close the dialog behind React's back: it skips the scene instead
		event.preventDefault()
		skip()
	}

	const { width, height, cy, hole, outer, end } = size
	// The ring, in holes: the parchment image is laid exactly over the screen
	const o = outer / hole
	const box = `${-o} ${-o} ${2 * o} ${2 * o}`
	const screenRect = {
		x: -width / 2 / hole,
		y: -cy / hole,
		width: width / hole,
		height: height / hole,
	}
	const sheet = `M ${-o} ${-o} H ${o} V ${o} H ${-o} Z ${fire.edge}`

	return (
		<dialog
			ref={dialogRef}
			className={`${styles.intro} ${isCalm ? styles.calm : ''}`}
			data-phase={phase}
			aria-labelledby="intro-speaker"
			aria-describedby="intro-line"
			onCancel={handleCancel}
			style={{
				'--cy': `${cy}px`,
				'--hole': `${hole}px`,
				'--outer': `${outer}px`,
				'--end': end,
			}}
		>
			<div className={styles.burn} aria-hidden="true">
				<svg viewBox={box}>
					<defs>
						<clipPath id="intro-paper">
							<path d={sheet} clipRule="evenodd" />
						</clipPath>
						<filter id="intro-scorch" x="-30%" y="-30%" width="160%" height="160%">
							<feGaussianBlur stdDeviation="0.09" />
						</filter>
						<filter id="intro-soft" x="-20%" y="-20%" width="140%" height="140%">
							<feGaussianBlur stdDeviation="0.012" />
						</filter>
					</defs>
					<g clipPath="url(#intro-paper)">
						<rect x={-o} y={-o} width={2 * o} height={2 * o} fill="#4a2a0e" />
						<image
							href="/opening/parchment.webp"
							{...screenRect}
							preserveAspectRatio="xMidYMid slice"
						/>
					</g>
				</svg>
				{/* The burnt band and the glowing rim: a layer of its own, shown when the fire starts */}
				<svg viewBox={box} className={styles.scorch}>
					<g clipPath="url(#intro-paper)">
						<path
							d={fire.edge}
							fill="none"
							stroke="#5a2e0c"
							strokeWidth="0.5"
							filter="url(#intro-scorch)"
							opacity="0.85"
						/>
						<path
							d={fire.edge}
							fill="none"
							stroke="#1c0d04"
							strokeWidth="0.09"
							filter="url(#intro-soft)"
						/>
						<path
							d={fire.edge}
							fill="none"
							stroke="#ff6a10"
							strokeWidth="0.05"
							filter="url(#intro-soft)"
						/>
					</g>
					<path d={fire.edge} fill="none" stroke="#ffcf6a" strokeWidth="0.012" />
				</svg>
			</div>
			{/* Inside the hole, until the circle catches fire: the same parchment */}
			<div className={styles.plug} aria-hidden="true" />

			{!isCalm && (
				<div aria-hidden="true">
					<div className={styles.heat} />
					<div className={styles.center}>
						{fire.smoke.map((puff, i) => (
							<span
								key={i}
								className={styles.smoke}
								style={{
									'--size': puff.size,
									'--x0': puff.from.x,
									'--y0': puff.from.y,
									'--x1': puff.to.x,
									'--y1': puff.to.y,
									'--delay': `${puff.delay}s`,
								}}
							/>
						))}
						{fire.flames.map((flame, i) => (
							<div
								key={i}
								className={styles.arm}
								style={{ '--angle': `${flame.angle}deg` }}
							>
								<div className={styles.ride}>
									<div className={styles.upright}>
										<div
											className={styles.flame}
											style={{
												'--size': flame.size,
												'--speed': `${flame.speed}s`,
												'--phase': `-${flame.phase}s`,
											}}
										/>
									</div>
								</div>
							</div>
						))}
						{fire.scraps.map((scrap, i) => (
							<div
								key={i}
								className={styles.arm}
								style={{ '--angle': `${scrap.angle}deg` }}
							>
								<div className={styles.ride}>
									<div className={styles.upright}>
										<div
											className={styles.scrap}
											style={{
												'--size': scrap.size,
												'--delay': `${scrap.delay}s`,
												'--life': `${scrap.life}s`,
												'--dx': scrap.dx,
												'--dy': scrap.dy,
												'--spin': `${scrap.spin}deg`,
											}}
										/>
									</div>
								</div>
							</div>
						))}
						{fire.embers.map((ember, i) => (
							<span
								key={i}
								className={styles.ember}
								style={{
									'--x0': ember.from.x,
									'--y0': ember.from.y,
									'--x1': ember.to.x,
									'--y1': ember.to.y,
									'--delay': `${ember.delay}s`,
								}}
							/>
						))}
					</div>
				</div>
			)}

			{/* The rune circle: asleep in ink, stirring while Galimvar speaks, then ablaze.
			    Three copies with fixed filters: only their opacity moves */}
			<div className={styles.circle} aria-hidden="true">
				<img className={styles.ink} src="/opening/seal.webp" alt="" />
				<img className={styles.stir} src="/opening/seal.webp" alt="" />
				<img className={styles.glow} src="/opening/seal.webp" alt="" />
			</div>

			<div className={styles.galimvar}>
				<div className={styles.bust} aria-hidden="true">
					<img
						className={styles.speaking}
						src="/galimvar/expressions/parle.webp"
						alt=""
					/>
					<img
						className={styles.casting}
						src="/galimvar/expressions/incantation.webp"
						alt=""
					/>
				</div>
				<div className={styles.bubble}>
					<span id="intro-speaker" className={styles.speaker}>
						{OPENING_INTRO.speaker}
					</span>
					<p id="intro-line">{OPENING_INTRO.line}</p>
					<button type="button" className={styles.ignite} onClick={ignite}>
						{OPENING_INTRO.ignite}
					</button>
				</div>
			</div>
			<button type="button" className={styles.skip} onClick={skip}>
				{OPENING_INTRO.skip}
			</button>
		</dialog>
	)
}
