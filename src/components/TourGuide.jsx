import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LAST_STEP } from '../adventure/tour'
import { TOUR_OFFER, TOUR_STEPS } from '../content/galimvarLines'
import styles from './TourGuide.module.css'

/**
 * Galimvar's guided tour (maquettes J1, J2, J3): his offer, then each step with the
 * element it talks about in a spotlight. The bubble sits next to his portrait.
 *
 * @param {{
 *   tour: ReturnType<import('../adventure/useTour').useTour>,
 *   offer?: { text: string, expression: string } | { text: string, expression: string, reply?: string }[],
 * }} props - offer: what Galimvar says to offer the tour (galimvarLines.js), in one bubble
 *   or several: each bubble but the last has a `reply` button that leads to the next one
 */
export default function TourGuide({ tour, offer = TOUR_OFFER }) {
	const { state } = tour
	const bubbleRef = useRef(null)

	const isOffered = state.status === 'offered'
	const isRunning = state.status === 'running'
	const step = isRunning ? TOUR_STEPS[state.step] : null
	// The offer, bubble after bubble: the visitor reads one, then clicks to see the next
	const offerLines = [offer].flat()
	const [offerIndex, setOfferIndex] = useState(0)
	const offerLine = offerLines[Math.min(offerIndex, offerLines.length - 1)]
	const isLastOfferLine = offerLine === offerLines.at(-1)
	const line = isOffered ? offerLine : step

	// Each new step takes the keyboard focus, so it is read and its buttons are close at hand
	useEffect(() => {
		if (line) bubbleRef.current?.focus()
	}, [line])

	// Escape skips the tour, like "Passer la visite"
	useEffect(() => {
		if (!line) return
		const handleKeyDown = (event) => {
			if (event.key === 'Escape') (isOffered ? tour.decline : tour.skip)()
		}
		document.addEventListener('keydown', handleKeyDown)
		return () => document.removeEventListener('keydown', handleKeyDown)
	}, [line, isOffered, tour])

	if (!line) return null

	return (
		<>
			{step?.target && <Spotlight target={step.target} />}

			<div className={styles.guide}>
				<img
					src={`/galimvar/expressions/${line.expression}.webp`}
					alt=""
					width="512"
					height="512"
					className={styles.expression}
					key={line.expression}
				/>
				<div
					ref={bubbleRef}
					role="dialog"
					aria-labelledby="tour-eyebrow"
					aria-describedby="tour-text"
					tabIndex={-1}
					className={styles.bubble}
					// A new key per line: the bubble pops up again at each step
					key={isOffered ? `offer-${offerIndex}` : state.step}
				>
					<p id="tour-eyebrow" className={styles.eyebrow}>
						{isOffered
							? 'Galimvar · Maître du jeu'
							: `Galimvar · Étape ${state.step + 1} / ${TOUR_STEPS.length}`}
					</p>
					<p id="tour-text" className={styles.text}>
						{line.text}
					</p>
					<div className={styles.buttons}>
						{isOffered && !isLastOfferLine ? (
							<button
								type="button"
								className={styles.primary}
								onClick={() => setOfferIndex((index) => index + 1)}
							>
								{offerLine.reply}
							</button>
						) : isOffered ? (
							<>
								<button
									type="button"
									className={styles.primary}
									onClick={tour.accept}
								>
									Oui, guide-moi
								</button>
								<button
									type="button"
									className={styles.quiet}
									onClick={tour.decline}
								>
									Non merci, je me débrouille
								</button>
							</>
						) : (
							<>
								<button
									type="button"
									className={styles.primary}
									onClick={tour.next}
								>
									{state.step === LAST_STEP ? 'Terminer' : 'Suivant'}
								</button>
								{state.step > 0 && (
									<button
										type="button"
										className={styles.secondary}
										onClick={tour.previous}
									>
										Précédent
									</button>
								)}
								{state.step < LAST_STEP && (
									<button
										type="button"
										className={styles.quiet}
										onClick={tour.skip}
									>
										Passer la visite
									</button>
								)}
							</>
						)}
					</div>
				</div>
			</div>
		</>
	)
}

/**
 * Darkens the page except the element marked data-tour="…", outlined in gold.
 * When the same name marks several elements (the navigation and its phone menu button),
 * the one actually displayed is used.
 */
function Spotlight({ target }) {
	const [box, setBox] = useState(null)

	useLayoutEffect(() => {
		const findTarget = () =>
			[...document.querySelectorAll(`[data-tour="${target}"]`)].find(
				(element) => element.getClientRects().length > 0,
			)
		const measure = () => {
			const element = findTarget()
			if (!element) return setBox(null)
			const { top, left, width, height } = element.getBoundingClientRect()
			setBox({ top, left, width, height })
		}

		findTarget()?.scrollIntoView({ block: 'center' })
		measure()
		window.addEventListener('resize', measure)
		window.addEventListener('scroll', measure, { passive: true })
		return () => {
			window.removeEventListener('resize', measure)
			window.removeEventListener('scroll', measure)
		}
	}, [target])

	if (!box) return null
	const margin = 8
	return (
		<div
			aria-hidden="true"
			className={styles.spotlight}
			style={{
				top: box.top - margin,
				left: box.left - margin,
				width: box.width + 2 * margin,
				height: box.height + 2 * margin,
			}}
		/>
	)
}
