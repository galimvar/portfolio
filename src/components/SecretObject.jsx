import { useSecrets } from '../adventure/SecretsContext'
import { SECRET_OBJECTS } from '../content/secretObjects'
import styles from './SecretObject.module.css'

/**
 * A secret object in its hiding place (maquettes K1, K3): small, a little in the shade,
 * given away by a sparkle now and then. A real button: clicking it opens its mini-game.
 * Once found, it leaves the decor.
 *
 * In a painted decor (the inn, #92), the decor draws the object itself, under its light and
 * its shade: the button is then an invisible area over it (area), with only the sparkle.
 *
 * @param {{
 *   id: string,
 *   spot?: { x: number, y: number },
 *   area?: { left: number, top: number, width: number, height: number },
 * }} props - the object, from SECRET_OBJECTS · spot, in %, when its place depends on the
 *   drawing (the map) · area, in %, the object as painted in its decor
 */
export default function SecretObject({ id, spot, area }) {
	const { play, isFound } = useSecrets()
	if (isFound(id)) return null

	const object = SECRET_OBJECTS.find((candidate) => candidate.id === id)
	if (area) {
		return (
			<button
				type="button"
				className={`${styles.object} ${styles.area}`}
				data-object={id}
				aria-label={object.label}
				onClick={() => play(id)}
				style={{
					left: `${area.left}%`,
					top: `${area.top}%`,
					width: `${area.width}%`,
					height: `${area.height}%`,
				}}
			>
				<span className={styles.sparkle} aria-hidden="true" />
			</button>
		)
	}

	const { x, y } = spot ?? object.spot
	// Drawn in the style of its hiding place (the map's ink): already its own light and shade
	const isDrawn = Boolean(object.drawing)
	return (
		<button
			type="button"
			className={isDrawn ? `${styles.object} ${styles.drawn}` : styles.object}
			data-object={id}
			aria-label={object.label}
			onClick={() => play(id)}
			style={{ left: `${x}%`, top: `${y}%` }}
		>
			<img
				src={`/secrets/${object.drawing ?? object.image}.webp`}
				alt=""
				width="320"
				height="320"
			/>
			<span className={styles.sparkle} aria-hidden="true" />
		</button>
	)
}
