import { useCallback, useRef } from 'react'
import { usePointer } from '../hooks/usePointer'
import styles from './Candle.module.css'

/** Distance (px) under which the flame starts to feel the pointer. */
const REACH_RADIUS = 260

/** The inn (chapter 1): a wax candle whose flame flickers when the pointer comes close. */
export default function Candle() {
	const candleRef = useRef(null)

	// No React state: the agitation is written as a CSS variable (--agitation), read by the flame.
	// The flame moves without React re-rendering anything.
	const handlePointer = useCallback(({ x, y }) => {
		const flame = candleRef.current?.querySelector(`.${styles.flame}`)
		if (!flame) return
		const rect = flame.getBoundingClientRect()
		const distance = Math.hypot(
			x - (rect.left + rect.width / 2),
			y - (rect.top + rect.height / 2),
		)
		const agitation = Math.max(0, 1 - distance / REACH_RADIUS)
		candleRef.current.style.setProperty('--agitation', agitation.toFixed(2))
	}, [])

	usePointer(handlePointer)

	return (
		<div className={styles.scene}>
			<div ref={candleRef} className={styles.candle}>
				<div className={styles.glow} />
				<div className={styles.flame} />
				<div className={styles.wick} />
				<div className={styles.wax} />
			</div>
		</div>
	)
}
