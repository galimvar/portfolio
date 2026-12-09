import { PROJECTS } from '../data/projects'

/*
 * French typography of the contents (docs/design.md, "Typographie des contenus"), checked on
 * every text, so that a new text cannot bring back a straight apostrophe or a plain space
 * before « ? ! : ; ». A plain space lets the browser start a line with the sign alone.
 */

/** Every module of src/content, except the tests (Vite's import.meta.glob) */
const CONTENT_MODULES = import.meta.glob(['./*.js', '!./*.test.js'], { eager: true })

/**
 * Every string inside a value, with where it comes from: objects and arrays are explored.
 * Functions are skipped (the lute's hints build their text from the melody).
 */
function collectTexts(value, path, texts = []) {
	if (typeof value === 'string') texts.push({ path, text: value })
	else if (Array.isArray(value))
		value.forEach((item, i) => collectTexts(item, `${path}[${i}]`, texts))
	else if (value && typeof value === 'object') {
		for (const [key, item] of Object.entries(value)) collectTexts(item, `${path}.${key}`, texts)
	}
	return texts
}

const TEXTS = [
	...Object.entries(CONTENT_MODULES).flatMap(([file, exports]) =>
		collectTexts(exports, file.replace('./', '').replace('.js', '')),
	),
	...collectTexts(PROJECTS, 'projects'),
]

describe('French typography of the contents', () => {
	it('finds the texts to check', () => {
		expect(TEXTS.length).toBeGreaterThan(200)
	})

	// One test per text: a failure says exactly which one
	it.each(TEXTS)('$path', ({ text }) => {
		// 1. No straight apostrophe at all: "l'auberge" must be written "l’auberge". A text
		//    has no other use for one (no code, no quotes: those are « »)
		expect(text).not.toMatch(/'/)

		// 2. No plain space (the ordinary one) before ? ! : ; or », nor after «.
		//    In the contents, "visiter ?" is written with a narrow no-break space (U+202F)
		//    before the "?", and "junior :" with a no-break space (U+00A0) before the ":".
		//    A plain " " in a regular expression only matches U+0020: the no-break ones pass
		expect(text).not.toMatch(/ [?!:;»]|« /)
	})
})
