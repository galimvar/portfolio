import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setReducedMotion } from '../test/pointer'
import Oracle from './Oracle'

/** The temple, with the chapter of the questions and a button of the page */
function renderTheTemple() {
	render(
		<>
			<section id="faq">
				<details>
					<summary>Une question ?</summary>
					<p>Sa réponse.</p>
				</details>
			</section>
			<button type="button">Un bouton</button>
			<Oracle />
		</>,
	)
}
const shootingStars = () => document.querySelectorAll('[data-shooting-star]')

describe('Oracle, the shooting stars', () => {
	it('sends one across the sky when a question opens', async () => {
		const user = userEvent.setup()
		renderTheTemple()

		await user.click(screen.getByText('Une question ?'))

		expect(shootingStars()).toHaveLength(1)
	})

	it('sends none when a question closes', async () => {
		const user = userEvent.setup()
		renderTheTemple()
		const question = screen.getByText('Une question ?')

		await user.click(question)
		await user.click(question)

		expect(shootingStars()).toHaveLength(1)
	})

	it('sends one from the spot of a click in the void', () => {
		renderTheTemple()

		fireEvent.click(document.body, { clientX: 300, clientY: 200 })

		expect(shootingStars()).toHaveLength(1)
		expect(shootingStars()[0]).toHaveStyle({ left: '300px', top: '200px' })
	})

	it('sends none from a click on the content', () => {
		renderTheTemple()

		fireEvent.click(screen.getByRole('button', { name: 'Un bouton' }))
		fireEvent.click(screen.getByText('Sa réponse.'))

		expect(shootingStars()).toHaveLength(0)
	})

	it('never fills the sky: three shooting stars at most at once', () => {
		renderTheTemple()

		for (let click = 0; click < 5; click++) fireEvent.click(document.body)

		expect(shootingStars()).toHaveLength(3)
	})

	it('sends none when the visitor prefers reduced motion', () => {
		setReducedMotion(true)
		renderTheTemple()

		fireEvent.click(document.body)

		expect(shootingStars()).toHaveLength(0)
	})
})
