import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { discoverEveryChapter } from '../test/adventure'
import { renderApp } from '../test/renderApp'

const chapter = () => within(document.getElementById('competences'))

function renderIn(mode) {
	localStorage.clear()
	localStorage.setItem('mode', mode)
	// In the adventure, every chapter discovered: these tests are about the content
	discoverEveryChapter()
	// The guided tour's offer would cover the page
	localStorage.setItem('visite-guidee', 'done')
	renderApp('/')
}

describe('SkillsChapter', () => {
	it('shows the four groups, with their phrase', () => {
		renderIn('direct')

		for (const title of ['Frontend', 'Backend', 'Base de données', 'Outils et méthodes']) {
			expect(chapter().getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
		}
		expect(
			chapter().getByText('Modéliser des données et les interroger en SQL.'),
		).toBeInTheDocument()
	})

	// Red until the TODO(human) of countProjectsByTechnology is written
	it('leads each technology used by projects to the filtered list, with its count', async () => {
		renderIn('direct')

		const react = await chapter().findByRole('link', { name: 'React, 2 projets' })
		expect(react).toHaveAttribute('href', '/?tag=react#projets')
		expect(chapter().getByRole('link', { name: 'Java, 1 projet' })).toHaveAttribute(
			'href',
			'/?tag=java#projets',
		)
	})

	it('shows the skills no project is tagged with, without a link', async () => {
		renderIn('direct')
		await chapter().findAllByRole('link')

		expect(chapter().getByText('Git et GitHub')).not.toHaveAttribute('href')
		expect(chapter().queryByRole('link', { name: /Git et GitHub/ })).toBeNull()
	})

	it('filters the projects when a technology is chosen', async () => {
		const user = userEvent.setup()
		renderIn('direct')

		await user.click(await chapter().findByRole('link', { name: 'Java, 1 projet' }))

		expect(screen.getByRole('button', { name: 'Java', pressed: true })).toBeInTheDocument()
	})

	it('seals each group with a rune in adventure mode only, the same content', () => {
		renderIn('aventure')

		expect(chapter().getByText('ᛉ')).toHaveAttribute('aria-hidden', 'true')
		expect(chapter().getByRole('heading', { level: 3, name: 'Backend' })).toBeInTheDocument()
	})
})
