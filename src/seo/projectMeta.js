import { DEFAULT_SHARE_IMAGE, MAX_DESCRIPTION_LENGTH, SITE_NAME } from './site.js'

/**
 * What a project's page says about itself before any JavaScript runs (#105): read by search
 * engines, and by LinkedIn, Slack or a messaging app when its link is shared. The build writes
 * it into the page's <head> (scripts/prerender.js).
 *
 * The preview pictures are 1200 × 630 crops of the desktop screenshot, in public/share/projects/:
 * a project with a desktop screenshot has one, named after its slug ("adalgo" → adalgo.jpg).
 *
 * @param {(typeof import('../data/projects').PROJECTS)[number]} project
 * @returns {{ title: string, description: string, image: string }} image: a path from the
 *   site's root, like '/share/projects/adalgo.jpg'
 */
export function projectMeta(project) {
	// 1. Title: the project, then the site ("Adalgo · Rémy Lagarre")
	const title = `${project.title} · ${SITE_NAME}`

	// 2. Description: the card's sentence, shortened on a word if it is too long
	const description = shorten(project.summary)

	// 3. Picture: the crop of the desktop screenshot, or the portfolio's preview
	const hasDesktopScreenshot = project.screenshots.desktop.length > 0
	const image = hasDesktopScreenshot ? `/share/projects/${project.slug}.jpg` : DEFAULT_SHARE_IMAGE

	return { title, description, image }
}

/** The text as is when it fits in MAX_DESCRIPTION_LENGTH, otherwise cut on a space and ended with "…" */
function shorten(text) {
	// Short enough: nothing to do
	if (text.length <= MAX_DESCRIPTION_LENGTH) return text

	// Where is the last space such that "start of the text + …" still fits?
	// ("…" is ONE character and counts in the length)
	const lastSpace = text.lastIndexOf(' ', MAX_DESCRIPTION_LENGTH - 1)

	return text.slice(0, lastSpace) + '…'
}
