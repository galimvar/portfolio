/**
 * Lighthouse CI (#107): measures the production build, in each visit mode, and fails below 90.
 *
 * One run per mode, chosen with LHCI_MODE (the CI runs both side by side, see ci.yml):
 * - direct: a first visit, as a recruiter sees it: no mode saved yet, the opening screen on top;
 * - aventure: a visitor who chose the adventure. The mode lives in localStorage, which
 *   Lighthouse empties before each measure: scripts/lighthouse-mode.cjs writes it first,
 *   and disableStorageReset keeps it.
 *
 * Locally: npm run build, then LHCI_MODE=aventure npx lhci autorun
 */
const MODE = process.env.LHCI_MODE ?? 'direct'
const PORT = 4173
const isAdventure = MODE === 'aventure'

// Judged on the median run, the one the summary table shows (scripts/lighthouse-summary.js).
// By default, Lighthouse CI keeps the best of the 3 runs
const AT_LEAST_90 = ['error', { minScore: 0.9, aggregationMethod: 'median-run' }]

module.exports = {
	ci: {
		collect: {
			// The build as Netlify serves it: vite preview also answers /projets/<slug>
			// with the prerendered <slug>.html
			startServerCommand: `npx vite preview --port ${PORT} --strictPort`,
			startServerReadyPattern: 'Local',
			url: [
				`http://localhost:${PORT}/`,
				// One project page stands for all of them: they share the same template
				`http://localhost:${PORT}/projets/viassist`,
			],
			// The median of 3 runs: one run alone varies by several points
			numberOfRuns: 3,
			...(isAdventure && {
				puppeteerScript: './scripts/lighthouse-mode.cjs',
				// puppeteer-core brings no browser: the CI's Chrome (CHROME_PATH)
				chromePath: process.env.CHROME_PATH,
			}),
			settings: {
				disableStorageReset: isAdventure,
			},
		},
		assert: {
			assertions: {
				'categories:performance': AT_LEAST_90,
				'categories:accessibility': AT_LEAST_90,
				'categories:best-practices': AT_LEAST_90,
				'categories:seo': AT_LEAST_90,
			},
		},
		upload: {
			// The HTML reports stay with the CI run (uploaded as an artifact, see ci.yml)
			target: 'filesystem',
			outputDir: `./.lighthouseci/reports-${MODE}`,
		},
	},
}
