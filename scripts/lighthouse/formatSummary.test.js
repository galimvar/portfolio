import { formatSummary } from './formatSummary'

/** One run as Lighthouse CI writes it in manifest.json (only the fields the summary reads). */
function run(path, summary, isRepresentativeRun = true) {
	return {
		url: `http://localhost:4173${path}`,
		isRepresentativeRun,
		summary: {
			performance: 1,
			accessibility: 1,
			'best-practices': 1,
			seo: 1,
			'agentic-browsing': 0.5,
			...summary,
		},
	}
}

/** The table row of a page. */
function rowOf(table, path) {
	return table.split('\n').find((line) => line.startsWith(`| \`${path}\``))
}

describe('formatSummary', () => {
	it('titles the table with the visit mode', () => {
		expect(formatSummary([run('/', {})], 'aventure')).toMatch(/^### Lighthouse : aventure\n/)
	})

	it('names the 4 categories of the threshold, in French, and no other', () => {
		const table = formatSummary([run('/', {})], 'direct')

		expect(table).toContain('| Page | Performance | Accessibilité | Bonnes pratiques | SEO |')
	})

	it('shows one row per page, from its representative run only', () => {
		const table = formatSummary(
			[
				run('/', { performance: 0.7 }, false),
				run('/', { performance: 0.99 }),
				run('/projets/viassist', { performance: 0.97 }),
				run('/projets/viassist', { performance: 0.5 }, false),
			],
			'direct',
		)

		expect(rowOf(table, '/')).toBe('| `/` | ✅ 99 | ✅ 100 | ✅ 100 | ✅ 100 |')
		expect(rowOf(table, '/projets/viassist')).toBe(
			'| `/projets/viassist` | ✅ 97 | ✅ 100 | ✅ 100 | ✅ 100 |',
		)
		expect(table.match(/^\| `/gm)).toHaveLength(2)
	})

	it('passes a score right at the threshold, and fails one below', () => {
		const table = formatSummary([run('/', { performance: 0.9, seo: 0.89 })], 'direct')

		expect(rowOf(table, '/')).toBe('| `/` | ✅ 90 | ✅ 100 | ✅ 100 | ❌ 89 |')
	})

	it('fails a score just below the threshold, even if it would round up to 90', () => {
		const table = formatSummary([run('/', { accessibility: 0.895 })], 'direct')

		expect(rowOf(table, '/')).toMatch(/^\| `\/` \| ✅ 100 \| ❌ /)
	})

	it('shows whole numbers, whatever the floating point arithmetic', () => {
		// 0.57 * 100 gives 56.99999999999999 in JavaScript
		const table = formatSummary([run('/', { performance: 0.57, seo: 0.966 })], 'direct')

		expect(rowOf(table, '/')).toBe('| `/` | ❌ 57 | ✅ 100 | ✅ 100 | ✅ 97 |')
	})

	it('shows a score of 0 as a score, not as a missing one', () => {
		const table = formatSummary([run('/', { performance: 0 })], 'direct')

		expect(rowOf(table, '/')).toBe('| `/` | ❌ 0 | ✅ 100 | ✅ 100 | ✅ 100 |')
	})

	it('fails a category Lighthouse could not measure', () => {
		const table = formatSummary([run('/', { performance: null })], 'direct')

		expect(rowOf(table, '/')).toBe('| `/` | ❌ — | ✅ 100 | ✅ 100 | ✅ 100 |')
	})

	it('points to the full reports and states the threshold', () => {
		expect(formatSummary([run('/', {})], 'aventure')).toContain(
			'Seuil : 90 dans chaque catégorie. Rapports complets : artefact `lighthouse-aventure` de ce run.',
		)
	})
})
