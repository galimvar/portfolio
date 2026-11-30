import { render, screen, within } from '@testing-library/react'
import { PROJECTS } from '../data/projects'
import ProjectCard from './ProjectCard'

const viassist = PROJECTS.find((project) => project.slug === 'viassist')
const adaquiz = PROJECTS.find((project) => project.slug === 'adaquiz')

describe('ProjectCard', () => {
	it('shows the title, the summary and the technology names', () => {
		render(<ProjectCard project={viassist} isAdventure={false} />)

		expect(screen.getByRole('heading', { level: 3, name: "Vi'Assist" })).toBeInTheDocument()
		expect(screen.getByText(viassist.summary)).toBeInTheDocument()
		const technologies = screen.getByRole('list', { name: 'Technologies' })
		// Labels from the catalogue, not ids: "Node.js", not "node"
		expect(within(technologies).getByText('Node.js')).toBeInTheDocument()
		expect(within(technologies).getAllByRole('listitem')).toHaveLength(
			viassist.technologies.length,
		)
	})

	it('only shows the links the project has', () => {
		render(<ProjectCard project={viassist} isAdventure={false} />)

		expect(screen.getByRole('link', { name: /Code de Vi'Assist/ })).toHaveAttribute(
			'href',
			viassist.links.github,
		)
		expect(screen.queryByRole('link', { name: /Démo/ })).not.toBeInTheDocument()
	})

	it('shows a demo link when there is one', () => {
		render(<ProjectCard project={adaquiz} isAdventure={false} />)

		expect(screen.getByRole('link', { name: /Démo de AdaQuiz/ })).toHaveAttribute(
			'href',
			adaquiz.links.demo,
		)
	})

	it('shows the same content in both modes', () => {
		const { container, rerender } = render(
			<ProjectCard project={viassist} isAdventure={false} />,
		)
		const linksInDirect = screen.getAllByRole('link').length
		const itemsInDirect = container.querySelectorAll('li').length

		rerender(<ProjectCard project={viassist} isAdventure={true} />)

		expect(screen.getByRole('heading', { name: "Vi'Assist" })).toBeInTheDocument()
		expect(screen.getAllByRole('link')).toHaveLength(linksInDirect)
		expect(container.querySelectorAll('li')).toHaveLength(itemsInDirect)
	})
})
