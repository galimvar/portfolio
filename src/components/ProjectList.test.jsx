import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { PROJECTS } from '../data/projects'
import { getCategories } from '../data/technologies'
import { ModeProvider } from '../mode/ModeContext'
import ProjectList from './ProjectList'

/** Shows the current URL, so a test can check what the filter wrote in it */
function CurrentUrl() {
	const { search, hash } = useLocation()
	// A <p>, not an <output>: <output> has the role "status", like the loading message
	return <p data-testid="url">{search + hash}</p>
}

function renderList(url = '/') {
	return render(
		<MemoryRouter initialEntries={[url]}>
			<ModeProvider>
				<ProjectList />
				<CurrentUrl />
			</ModeProvider>
		</MemoryRouter>,
	)
}

/** Titles of the cards on screen, once the projects are loaded */
async function displayedTitles() {
	const titles = await screen.findAllByRole('heading', { level: 3 })
	return titles.map((title) => title.textContent)
}

function titlesOf(projects) {
	return projects.map((project) => project.title)
}

describe('ProjectList', () => {
	it('announces the loading, then replaces it with the cards', async () => {
		renderList()
		expect(screen.getByRole('status')).toHaveTextContent('Chargement des projets')

		// findBy… waits (up to 1 s) for the element to appear: the projects arrive asynchronously
		expect(await screen.findByRole('heading', { name: "Vi'Assist" })).toBeInTheDocument()
		expect(screen.queryByText('Chargement des projets…')).not.toBeInTheDocument()
	})

	it('shows every project, in display order', async () => {
		renderList()

		expect(await displayedTitles()).toEqual(titlesOf(PROJECTS))
	})
})

/*
 * Expected results are computed from the data, so they stay true when a project is added.
 */
describe('ProjectList filters', () => {
	it('shows only the projects of the tag in the URL', async () => {
		renderList('/?tag=backend')

		const backendProjects = PROJECTS.filter((project) =>
			getCategories(project.technologies).includes('backend'),
		)
		expect(await displayedTitles()).toEqual(titlesOf(backendProjects))
		expect(screen.getByRole('button', { name: 'Backend' })).toHaveAttribute(
			'aria-pressed',
			'true',
		)
	})

	it('filters on click, and writes the filter in the URL without losing the #section', async () => {
		const user = userEvent.setup()
		renderList('/#projets')

		await user.click(await screen.findByRole('button', { name: 'Java' }))

		const javaProjects = PROJECTS.filter((project) => project.technologies.includes('java'))
		expect(await displayedTitles()).toEqual(titlesOf(javaProjects))
		expect(screen.getByTestId('url')).toHaveTextContent('?tag=java#projets')
	})

	it('removes the filter from the URL with "Tous"', async () => {
		const user = userEvent.setup()
		renderList('/?tag=java#projets')

		await user.click(await screen.findByRole('button', { name: 'Tous' }))

		expect(await displayedTitles()).toEqual(titlesOf(PROJECTS))
		expect(screen.getByTestId('url').textContent).toBe('#projets')
	})

	it('ignores an unknown tag in the URL', async () => {
		renderList('/?tag=whatever')

		expect(await displayedTitles()).toEqual(titlesOf(PROJECTS))
		expect(screen.getByRole('button', { name: 'Tous' })).toHaveAttribute('aria-pressed', 'true')
	})
})
