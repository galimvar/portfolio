import { CATEGORIES, TECHNOLOGIES } from '../data/technologies'
import styles from './TagFilter.module.css'

/**
 * Filter buttons, one filter at a time (docs/design.md, "Filtres").
 * First row: "Tous" and the categories. Second row, quieter: the technologies.
 *
 * @param {{ technologies: string[], activeTag: string | null, onChange: (tag: string | null) => void }} props
 */
export default function TagFilter({ technologies, activeTag, onChange }) {
	function renderButton(tag, label, className) {
		return (
			<button
				key={tag ?? 'all'}
				type="button"
				// Toggle button: screen readers announce "pressed" on the active filter
				aria-pressed={activeTag === tag}
				className={className}
				onClick={() => onChange(tag)}
			>
				{label}
			</button>
		)
	}

	return (
		<div className={styles.filter}>
			<div role="group" aria-label="Filtrer par catégorie" className={styles.row}>
				{renderButton(null, 'Tous', styles.category)}
				{Object.entries(CATEGORIES).map(([id, { label }]) =>
					renderButton(id, label, styles.category),
				)}
			</div>
			<div role="group" aria-label="Filtrer par technologie" className={styles.row}>
				{technologies.map((id) =>
					renderButton(id, TECHNOLOGIES[id]?.label ?? id, styles.technology),
				)}
			</div>
		</div>
	)
}
