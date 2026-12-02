import { useEffect, useReducer, useRef, useState } from 'react'
import { getHint } from '../adventure/hints'
import { initialLuteState, luteReducer } from '../adventure/lute'
import { pluck, unlockSound } from '../adventure/luteSound'
import { LUTE_STRINGS, LUTE_TEXTS, MELODIES } from '../content/lute'
import styles from './LuteGame.module.css'

// Galimvar's tempo, in ms: a pause before he plays, then one note every NOTE_STEP
const LISTEN_DELAY = 800
const NOTE_STEP = 700
// How long a string stays lit: when Galimvar plays it, when the visitor does
const NOTE_LIT = 500
const TOUCH_LIT = 250

const frequencyOf = (string) => LUTE_STRINGS.find((item) => item.string === string).frequency

/**
 * The lute's mini-game, "La mélodie oubliée" (#58, maquette L1), inside the SecretGame window.
 * The rules live in luteReducer and checkMelody; this component plays the melodies, lights
 * the strings and listens to the visitor (click, touch, keys 1 to 4).
 *
 * @param {{ onWin: () => void }} props
 */
export default function LuteGame({ onWin }) {
	const [state, dispatch] = useReducer(luteReducer, initialLuteState)
	// The string lit right now, or null
	const [lit, setLit] = useState(null)
	const [soundOn, setSoundOn] = useState(false)
	// Read by the timers, so that switching the sound does not restart the melody
	const soundRef = useRef(false)
	const touchTimer = useRef(null)

	const melody = MELODIES[state.round]
	// The hint is written for the melody being played: it changes with the melody
	const hint = getHint(LUTE_TEXTS.hints, state.failures)?.(melody)

	// Galimvar plays the melody: each string lights up in turn, then it is the visitor's turn
	useEffect(() => {
		if (state.phase !== 'listening') return
		const timers = melody.flatMap((string, index) => {
			const start = LISTEN_DELAY + index * NOTE_STEP
			return [
				setTimeout(() => {
					setLit(string)
					if (soundRef.current) pluck(frequencyOf(string))
				}, start),
				setTimeout(() => setLit(null), start + NOTE_LIT),
			]
		})
		timers.push(
			setTimeout(
				() => dispatch({ type: 'listened' }),
				LISTEN_DELAY + melody.length * NOTE_STEP,
			),
		)
		// Also when React runs the effect twice in development: the melody starts over cleanly
		return () => timers.forEach(clearTimeout)
	}, [state.phase, melody])

	// The visitor plays a string: it lights up briefly, and the reducer judges the note
	function playString(string) {
		if (state.phase !== 'playing') return
		clearTimeout(touchTimer.current)
		setLit(string)
		touchTimer.current = setTimeout(() => setLit(null), TOUCH_LIT)
		if (soundRef.current) pluck(frequencyOf(string))
		dispatch({ type: 'play', string })
	}

	// Keys 1 to 4, wherever the focus is in the window. The listener is added once and
	// always calls the latest playString (which reads the current phase)
	const playStringRef = useRef(playString)
	useEffect(() => {
		playStringRef.current = playString
	})
	useEffect(() => {
		function onKeyDown(event) {
			if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
			const key = LUTE_STRINGS.find((item) => String(item.string) === event.key)
			if (key) playStringRef.current(key.string)
		}
		document.addEventListener('keydown', onKeyDown)
		return () => {
			document.removeEventListener('keydown', onKeyDown)
			clearTimeout(touchTimer.current)
		}
	}, [])

	function toggleSound() {
		// Browsers only allow sound after a gesture: this click is the one
		if (!soundOn) unlockSound()
		soundRef.current = !soundOn
		setSoundOn(!soundOn)
	}

	if (state.phase === 'won') {
		return (
			<div className={styles.victory}>
				<img
					src={`/galimvar/expressions/${LUTE_TEXTS.victory.expression}.webp`}
					alt=""
					width="160"
					height="160"
				/>
				<p role="status" className={styles.bubble}>
					{LUTE_TEXTS.victory.text}
				</p>
				<button type="button" className={styles.take} onClick={onWin}>
					Emporter le luth
				</button>
			</div>
		)
	}

	return (
		<div className={styles.game}>
			<p className={styles.instructions}>{LUTE_TEXTS.instructions}</p>

			<div className={styles.bar}>
				<p className={styles.status} role="status">
					<strong>
						Mélodie {state.round + 1} / {MELODIES.length}
					</strong>
					{` · ${statusText(state, melody)}`}
				</p>
				<button
					type="button"
					className={styles.sound}
					aria-pressed={soundOn}
					onClick={toggleSound}
				>
					<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
						<path d="M11 5 6 9H2v6h4l5 4V5z" />
						{soundOn ? (
							<path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
						) : (
							<path d="M22 9l-6 6M16 9l6 6" />
						)}
					</svg>
					Son
				</button>
			</div>

			<div className={styles.strings}>
				{LUTE_STRINGS.map(({ string, note }) => (
					<button
						key={string}
						type="button"
						className={styles.string}
						data-lit={lit === string || undefined}
						aria-label={`Corde ${string}, ${note}`}
						// Not disabled: a disabled button would lose the focus while Galimvar plays
						aria-disabled={state.phase !== 'playing'}
						onClick={() => playString(string)}
					>
						<span aria-hidden="true" className={styles.line} />
						<span aria-hidden="true" className={styles.label}>
							{string} · {note}
						</span>
					</button>
				))}
			</div>

			{hint && (
				<div className={styles.hint}>
					<img src="/galimvar/expressions/sceptique.webp" alt="" width="96" height="96" />
					<p className={styles.bubble}>
						<strong className={styles.hintLabel}>Indice de Galimvar</strong>
						{hint}
					</p>
				</div>
			)}

			<p className={styles.help}>{LUTE_TEXTS.help}</p>
		</div>
	)
}

/** What the status line says, depending on the phase */
function statusText(state, melody) {
	if (state.phase === 'listening') {
		return state.mistake
			? 'Fausse note ! Galimvar rejoue la mélodie…'
			: 'Galimvar joue, écoute bien…'
	}
	const count = state.played.length
	return `à toi de jouer : ${count} ${count > 1 ? 'notes' : 'note'} sur ${melody.length}`
}
