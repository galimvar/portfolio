import { buildSitemap } from './sitemap'

describe('buildSitemap', () => {
	it('lists every page, one <url> each', () => {
		const sitemap = buildSitemap(['https://exemple.fr/', 'https://exemple.fr/projets/adalgo'])

		expect(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true)
		expect(sitemap).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')
		expect(sitemap).toContain('<url><loc>https://exemple.fr/</loc></url>')
		expect(sitemap).toContain('<url><loc>https://exemple.fr/projets/adalgo</loc></url>')
		expect(sitemap.match(/<url>/g)).toHaveLength(2)
	})
})
