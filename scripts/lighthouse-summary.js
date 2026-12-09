/**
 * Prints the Lighthouse scores of one visit mode as a Markdown table (#107).
 * The CI appends it to the job summary: the scores show on the run's page, without
 * downloading the reports.
 *
 * Run after `lhci autorun`, with the same LHCI_MODE: LHCI_MODE=aventure node scripts/lighthouse-summary.js
 */
import { existsSync, readFileSync } from 'node:fs'
import { formatSummary } from './lighthouse/formatSummary.js'

const mode = process.env.LHCI_MODE ?? 'direct'
const manifestPath = `.lighthouseci/reports-${mode}/manifest.json`

if (existsSync(manifestPath)) {
	const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
	console.log(formatSummary(manifest, mode))
} else {
	// The measure itself failed (server, browser): the job's log says why
	console.log(
		`### Lighthouse : ${mode}\n\nAucun résultat : la mesure n'a pas abouti, voir le journal du job.`,
	)
}
