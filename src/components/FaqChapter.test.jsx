import { within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FAQ } from '../content/faq'
import { renderApp } from '../test/renderApp'
import { asRead } from '../test/text'

const chapter = () => within(document.getElementById('faq'))

function renderIn(mode) {
	localStorage.clear()
	localStorage.setItem('mode', mode)
	// The guided tour's offer would cover the page
	localStorage.setItem('visite-guidee', 'done')
	renderApp('/')
}

describe('FaqChapter', () => {
	it('shows every question, all closed on arrival', () => {
		renderIn('direct')

		for (const { question } of FAQ) {
			expect(chapter().getByText(asRead(question)).closest('details')).not.toHaveAttribute(
				'open',
			)
		}
	})

	it('opens an answer when its question is chosen, then closes it', async () => {
		const user = userEvent.setup()
		renderIn('direct')
		const question = chapter().getByText(asRead(FAQ[1].question))

		await user.click(question)
		expect(question.closest('details')).toHaveAttribute('open')
		expect(chapter().getByText(asRead(FAQ[1].answer))).toBeInTheDocument()

		await user.click(question)
		expect(question.closest('details')).not.toHaveAttribute('open')
	})

	it('marks the questions with a star in adventure mode only, the same content', () => {
		renderIn('aventure')

		expect(chapter().getAllByText('✦')).toHaveLength(FAQ.length)
		expect(chapter().getAllByText('✦')[0]).toHaveAttribute('aria-hidden', 'true')
		expect(chapter().getByText(asRead(FAQ[0].answer))).toBeInTheDocument()
	})
})
