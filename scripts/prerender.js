/**
 * After `vite build` (#105, docs/design.md "Aperçu de partage"): a page per project,
 * the sitemap and robots.txt.
 *
 * LinkedIn, Slack or a messaging app read the HTML of a shared link without running its
 * JavaScript. In a single-page app, every address gets the same index.html: a project's link
 * would show the portfolio's preview. So the build writes dist/projets/<slug>.html, a copy of
 * index.html with the project's title, description and picture. Netlify serves this real file
 * at /projets/<slug> before its SPA fallback, then React takes over as usual.
 *
 * <slug>.html and not <slug>/index.html: Netlify would redirect /projets/<slug> to
 * /projets/<slug>/ (301) to reach a folder's index, and the canonical URL would redirect.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { PROJECTS } from '../src/data/projects.js'
import { withPageHead } from '../src/seo/pageHead.js'
import { projectMeta } from '../src/seo/projectMeta.js'
import { SITE_URL } from '../src/seo/site.js'
import { buildSitemap } from '../src/seo/sitemap.js'

const DIST = 'dist'
const index = await readFile(join(DIST, 'index.html'), 'utf8')

for (const project of PROJECTS) {
	const path = `/projets/${project.slug}`
	const { title, description, image } = projectMeta(project)
	const page = withPageHead(index, {
		title,
		description,
		url: SITE_URL + path,
		image: SITE_URL + image,
	})
	await mkdir(join(DIST, 'projets'), { recursive: true })
	await writeFile(join(DIST, `${path}.html`), page)
}

const urls = [`${SITE_URL}/`, ...PROJECTS.map((project) => `${SITE_URL}/projets/${project.slug}`)]
await writeFile(join(DIST, 'sitemap.xml'), buildSitemap(urls))

// Every page may be indexed; the robots learn where the sitemap is
await writeFile(
	join(DIST, 'robots.txt'),
	`User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
)

console.log(`prerender: ${PROJECTS.length} project pages, sitemap.xml and robots.txt in ${DIST}/`)
