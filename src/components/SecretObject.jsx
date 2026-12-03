import { useSecrets } from '../adventure/SecretsContext'
import { SECRET_OBJECTS } from '../content/secretObjects'
import styles from './SecretObject.module.css'

/**
 * A secret object in its hiding place (maquettes K1, K3): small, a little in the shade,
 * given away by a sparkle now and then. A real button: clicking it opens its mini-game.
 * Once found, it leaves the decor.
 *
 * @param {{ id: string, spot?: { x: number, y: number } }} props - the object, from
 *   SECRET_OBJECTS; spot, in %, when its place depends on the drawing (the map)
 */
export default function SecretObject({ id, spot }) {
	const { play, isFound } = useSecrets()
	if (isFound(id)) return null

	const object = SECRET_OBJECTS.find((candidate) => candidate.id === id)
	const { x, y } = spot ?? object.spot
	return (
		<button
			type="button"
			className={styles.object}
			data-object={id}
			aria-label={object.label}
			onClick={() => play(id)}
			style={{ left: `${x}%`, top: `${y}%` }}
		>
			<img src={`/secrets/${object.image}.webp`} alt="" width="320" height="320" />
			<span className={styles.sparkle} aria-hidden="true" />
		</button>
	)
}
