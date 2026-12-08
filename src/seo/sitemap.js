import { escapeHtml } from './pageHead.js'

/**
 * The sitemap (#105): the list of the site's pages, for search engines.
 * https://www.sitemaps.org/protocol.html
 *
 * @param {string[]} urls - absolute addresses
 * @returns {string} the sitemap.xml file
 */
export function buildSitemap(urls) {
	const entries = urls.map((url) => `\t<url><loc>${escapeHtml(url)}</loc></url>`).join('\n')
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`
}
