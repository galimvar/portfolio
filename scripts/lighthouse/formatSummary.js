/** The threshold of #107: below it, the CI fails (lighthouserc.cjs). */
export const THRESHOLD = 0.9

/**
 * The 4 categories of #107, in the order of the Lighthouse report, with their French names.
 * Lighthouse measures others too (agentic-browsing): they are not part of the threshold.
 */
const CATEGORIES = [
	['performance', 'Performance'],
	['accessibility', 'Accessibilité'],
	['best-practices', 'Bonnes pratiques'],
	['seo', 'SEO'],
]

/**
 * Turns Lighthouse CI's manifest.json into the Markdown table shown in the job summary.
 *
 * @param {{ url: string, isRepresentativeRun: boolean, summary: Record<string, number | null> }[]} manifest
 *   one entry per run: 3 runs per page, one of them marked as representative (the median)
 * @param {string} mode - 'direct' or 'aventure'
 * @returns {string}
 * @example
 * formatSummary(manifest, 'direct')
 * // ### Lighthouse : direct
 * //
 * // | Page | Performance | Accessibilité | Bonnes pratiques | SEO |
 * // | --- | --- | --- | --- | --- |
 * // | `/` | ✅ 99 | ✅ 100 | ✅ 96 | ✅ 100 |
 * // | `/projets/viassist` | ❌ 85 | ✅ 100 | ✅ 100 | ✅ 100 |
 * //
 * // Seuil : 90 dans chaque catégorie. Rapports complets : artefact `lighthouse-direct` de ce run.
 */
export function formatSummary(manifest, mode) {
	// One run per page: the one Lighthouse CI marked as representative
	const runs = manifest.filter((run) => run.isRepresentativeRun)

	// One row per page: its path, then one cell per category
	const rows = runs.map((run) => {
		// 'http://localhost:4173/projets/viassist' → '/projets/viassist'
		const path = new URL(run.url).pathname
		const cells = CATEGORIES.map(([id]) => formatScore(run.summary[id]))
		return `| \`${path}\` | ${cells.join(' | ')} |`
	})

	// Assembled: title, header (the French names), separator, rows, the threshold
	return [
		`### Lighthouse : ${mode}`,
		'',
		`| Page | ${CATEGORIES.map(([, name]) => name).join(' | ')} |`,
		`| --- | ${CATEGORIES.map(() => '---').join(' | ')} |`,
		...rows,
		'',
		`Seuil : ${THRESHOLD * 100} dans chaque catégorie. Rapports complets : artefact \`lighthouse-${mode}\` de ce run.`,
	].join('\n')
}

/** 0.96 → '✅ 96', 0.85 → '❌ 85', a score Lighthouse could not compute (null) → '❌ —' */
function formatScore(score) {
	// No score: the category could not be measured, which the CI counts as a failure
	if (score == null) return '❌ —'

	// The raw score against THRESHOLD, not the displayed one: 0.895 shows as 90 but fails
	const icon = score >= THRESHOLD ? '✅' : '❌'
	return `${icon} ${Math.round(score * 100)}`
}
