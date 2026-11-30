import { render, screen } from '@testing-library/react'
import { PROJECTS } from '../data/projects'
import { ModeProvider } from '../mode/ModeContext'
import ProjectList from './ProjectList'

function renderList() {
	return render(
		<ModeProvider>
			<ProjectList />
		</ModeProvider>,
	)
}

/*
 * These tests are red until the TODO(human) of ProjectList is written:
 * they describe what your loading code must do.
 */
describe('ProjectList', () => {
	it('announces the loading, then replaces it with the cards', async () => {
		renderList()
		expect(screen.getByRole('status')).toHaveTextContent('Chargement des projets')

		// findBy… waits (up to 1 s) for the element to appear: the projects arrive asynchronously
		expect(await screen.findByRole('heading', { name: "Vi'Assist" })).toBeInTheDocument()
		expect(screen.queryByRole('status')).not.toBeInTheDocument()
	})

	it('shows every project, in display order', async () => {
		renderList()

		const titles = await screen.findAllByRole('heading', { level: 3 })
		expect(titles.map((title) => title.textContent)).toEqual(
			PROJECTS.map((project) => project.title),
		)
	})
})
