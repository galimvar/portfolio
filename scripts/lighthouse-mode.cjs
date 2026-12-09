/**
 * Run by Lighthouse CI before each measure in adventure mode (lighthouserc.cjs):
 * saves the mode the way the opening screen does, so the page loads as the adventure.
 * Only the mode: the guided tour and the chapters to discover stay as on a first visit.
 *
 * @param {import('puppeteer-core').Browser} browser
 * @param {{ url: string }} context
 */
module.exports = async (browser, { url }) => {
	const page = await browser.newPage()
	// localStorage belongs to an origin: open the site once to write into it
	await page.goto(new URL('/', url).href)
	await page.evaluate(() => localStorage.setItem('mode', 'aventure'))
	await page.close()
}
