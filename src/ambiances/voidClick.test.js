import { isInTheVoid } from './voidClick'

/** A small page, like the real one: a layout, a chapter, content to read and to use */
function buildPage() {
	document.body.innerHTML = `
		<div class="layout">
			<main>
				<section id="faq">
					<h2>Les questions</h2>
					<p class="intro">Un paragraphe à <em>lire</em>.</p>
					<div class="list">
						<details>
							<summary><span class="star">✦</span> Une question ?</summary>
							<p>Sa réponse.</p>
						</details>
						<ul class="tags"><li>React</li><li>Node.js</li></ul>
					</div>
					<a href="#contact"><span class="label">Chapitre suivant</span></a>
					<button type="button"><svg><path d="M0 0" /></svg></button>
					<label for="name">Nom</label>
					<input id="name" />
					<textarea></textarea>
					<img alt="Une capture" src="capture.png" />
				</section>
			</main>
		</div>
	`
}
const $ = (selector) => document.querySelector(selector)

describe('isInTheVoid', () => {
	beforeEach(buildPage)

	it('is true on the empty space of the page', () => {
		expect(isInTheVoid(document.documentElement)).toBe(true)
		expect(isInTheVoid(document.body)).toBe(true)
		expect(isInTheVoid($('.layout'))).toBe(true)
		expect(isInTheVoid($('main'))).toBe(true)
		expect(isInTheVoid($('section'))).toBe(true)
	})

	it('is true between the pieces of content of a list', () => {
		expect(isInTheVoid($('.list'))).toBe(true)
		expect(isInTheVoid($('.tags'))).toBe(true)
	})

	it('is false on something to use, even on a piece inside it', () => {
		expect(isInTheVoid($('a'))).toBe(false)
		expect(isInTheVoid($('a .label'))).toBe(false)
		expect(isInTheVoid($('button'))).toBe(false)
		expect(isInTheVoid($('button path'))).toBe(false)
		expect(isInTheVoid($('summary'))).toBe(false)
		expect(isInTheVoid($('summary .star'))).toBe(false)
		expect(isInTheVoid($('label'))).toBe(false)
		expect(isInTheVoid($('input'))).toBe(false)
		expect(isInTheVoid($('textarea'))).toBe(false)
	})

	it('is false on something to read', () => {
		expect(isInTheVoid($('h2'))).toBe(false)
		expect(isInTheVoid($('.intro'))).toBe(false)
		expect(isInTheVoid($('.intro em'))).toBe(false)
		expect(isInTheVoid($('details p'))).toBe(false)
		expect(isInTheVoid($('.tags li'))).toBe(false)
		expect(isInTheVoid($('img'))).toBe(false)
	})

	it('is false on an open question, around its answer too', () => {
		expect(isInTheVoid($('details'))).toBe(false)
	})
})
