import painting from '../ambiances/painting.module.css'
import SecretObject from './SecretObject'
import styles from './PaintedHidingPlace.module.css'

/**
 * A secret object's hiding place in a painted decor (#92): its button, laid over the spot
 * where the decor paints the object.
 *
 * The decor is hidden from screen readers (AmbianceStage, aria-hidden): a button inside it
 * would be hidden too, while it can still take the focus. So the button lives here, in the
 * page, where it is read and reached in the order of the content. A box with the same
 * proportions as the painting (painting.module.css) keeps it on its painted spot.
 *
 * @param {{
 *   size: { width: number, height: number },
 *   objectId: string,
 *   area: { left: number, top: number, width: number, height: number },
 *   phoneFocusX?: number,
 * }} props - size: the painting's, in px · objectId: from SECRET_OBJECTS · area: the
 *   object as painted, in % of the painting · phoneFocusX: the decor's framing on a phone,
 *   when it has its own (painting.module.css)
 */
export default function PaintedHidingPlace({ size, objectId, area, phoneFocusX }) {
	return (
		<div className={styles.layer} data-hiding-place>
			<div className={painting.frame}>
				<div
					className={painting.box}
					style={{ '--ratio': size.width / size.height, '--phone-focus-x': phoneFocusX }}
				>
					<SecretObject id={objectId} area={area} />
				</div>
			</div>
		</div>
	)
}
