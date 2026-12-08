/**
 * Writes a page's own details into a copy of index.html (#105): its title, description,
 * canonical address and preview (Open Graph, Twitter card). Used at build time by
 * scripts/prerender.js, for the pages read by robots that do not run JavaScript.
 *
 * index.html holds every tag already, with the home page's values: each one is found and its
 * value replaced. A tag missing from index.html is an error, not a silent preview gone wrong.
 */

/** A value made safe inside a double-quoted attribute, or between tags */
export function escapeHtml(text) {
	return text
		.replaceAll('&', '&amp;')
		.replaceAll('"', '&quot;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
}

/**
 * Replaces an attribute's value in the one tag that carries `identifier`, wherever the tag
 * breaks its lines (Prettier puts a long <meta> on several)
 */
function setAttribute(html, identifier, attribute, value) {
	const tag = new RegExp(`<[^>]*\\s${identifier}[^>]*>`)
	const found = html.match(tag)
	if (!found) throw new Error(`index.html has no tag with ${identifier}`)
	const changed = found[0].replace(
		new RegExp(`(\\s${attribute}=")[^"]*(")`),
		(_, before, after) => before + escapeHtml(value) + after,
	)
	return html.replace(found[0], () => changed)
}

/**
 * @param {string} html - the built index.html
 * @param {{ title: string, description: string, url: string, image: string }} page - url and
 *   image: absolute addresses (https://…)
 * @returns {string} the same page, with this page's details
 */
export function withPageHead(html, { title, description, url, image }) {
	if (!/<title>[^<]*<\/title>/.test(html)) throw new Error('index.html has no <title>')
	let page = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
	page = setAttribute(page, 'name="description"', 'content', description)
	page = setAttribute(page, 'rel="canonical"', 'href', url)
	page = setAttribute(page, 'property="og:title"', 'content', title)
	page = setAttribute(page, 'property="og:description"', 'content', description)
	page = setAttribute(page, 'property="og:url"', 'content', url)
	page = setAttribute(page, 'property="og:image"', 'content', image)
	return page
}
