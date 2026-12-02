import { useState } from 'react'
import { getHint } from '../adventure/hints'
import { initialMushroomState, pickMushroom } from '../adventure/mushroom'
import { MUSHROOM_TEXTS, MUSHROOMS } from '../content/mushroom'
import { GalimvarHint, GameVictory } from './GamePieces'
import styles from './MushroomGame.module.css'

/**
 * The mushroom's mini-game, "La devinette du cueilleur" (#59, maquette L2), inside the
 * SecretGame window. The rule lives in pickMushroom; this component shows the riddle and
 * the four mushrooms, as native radio buttons: arrows to move, Enter or "Cueillir" to pick.
 *
 * @param {{ onWin: () => void }} props
 */
export default function MushroomGame({ onWin }) {
	const [game, setGame] = useState(initialMushroomState)
	const [selected, setSelected] = useState(null)
	// "Cueillir" without a mushroom chosen: Galimvar asks for one
	const [nothingChosen, setNothingChosen] = useState(false)

	const hint = getHint(MUSHROOM_TEXTS.hints, game.failures)

	function pick(event) {
		// A form submitted with Enter or the button: no page reload
		event.preventDefault()
		if (selected === null) {
			setNothingChosen(true)
			return
		}
		setNothingChosen(false)
		setGame(pickMushroom(game, selected))
	}

	if (game.won) {
		return (
			<GameVictory
				line={MUSHROOM_TEXTS.victory}
				takeLabel="Emporter le champignon"
				onTake={onWin}
			/>
		)
	}

	return (
		<form className={styles.game} onSubmit={pick}>
			<p className={styles.riddle}>{MUSHROOM_TEXTS.riddle}</p>

			<fieldset className={styles.choices}>
				<legend className={styles.question}>{MUSHROOM_TEXTS.question}</legend>
				{MUSHROOMS.map((mushroom) => (
					<label key={mushroom.id} className={styles.choice}>
						<input
							type="radio"
							name="mushroom"
							value={mushroom.id}
							className="visually-hidden"
							checked={selected === mushroom.id}
							onChange={() => setSelected(mushroom.id)}
						/>
						<img
							src={`/secrets/${mushroom.image}.webp`}
							alt=""
							width="88"
							height="104"
						/>
						<span className={styles.name}>{mushroom.name}</span>
						{game.tried.includes(mushroom.id) && (
							<span className={styles.tried}>
								{/* Read as "…, déjà essayé" rather than glued to the name */}
								<span className="visually-hidden">, </span>
								Déjà essayé
							</span>
						)}
					</label>
				))}
			</fieldset>

			<div className={styles.actions}>
				<button type="submit" className={styles.pick}>
					Cueillir
				</button>
				<p role="status" className={styles.status}>
					{statusText(game, nothingChosen)}
				</p>
			</div>

			{hint && <GalimvarHint>{hint}</GalimvarHint>}

			<p className={styles.help}>{MUSHROOM_TEXTS.help}</p>
		</form>
	)
}

/** What Galimvar says under the mushrooms */
function statusText(game, nothingChosen) {
	if (nothingChosen) return "Choisis d'abord un champignon."
	if (game.wrong === null) return ''
	return `${MUSHROOM_TEXTS.comments[game.wrong]} Essai ${game.failures + 1}.`
}
