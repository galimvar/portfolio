import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { PROJECTS } from '../data/projects'
import ProjectCard from './ProjectCard'
import { asRead } from '../test/text'

const viassist = PROJECTS.find((project) => project.slug === 'viassist')
const adaquiz = PROJECTS.find((project) => project.slug === 'adaquiz')

// The card holds a router Link: it needs a router around it
function renderCard(props) {
	return render(<ProjectCard isAdventure={false} {...props} />, { wrapper: MemoryRouter })
}

describe('ProjectCard', () => {
	it('shows the title, the summary and the technology names', () => {
		renderCard({ project: viassist })

		expect(screen.getByRole('heading', { level: 3, name: 'Vi’Assist' })).toBeInTheDocument()
		expect(screen.getByText(asRead(viassist.summary))).toBeInTheDocument()
		const technologies = screen.getByRole('list', { name: 'Technologies' })
		// Labels from the catalogue, not ids: "Node.js", not "node"
		expect(within(technologies).getByText('Node.js')).toBeInTheDocument()
		expect(within(technologies).getAllByRole('listitem')).toHaveLength(
			viassist.technologies.length,
		)
	})

	it('only shows the links the project has', () => {
		renderCard({ project: viassist })

		expect(screen.getByRole('link', { name: /Code de Vi’Assist/ })).toHaveAttribute(
			'href',
			viassist.links.github,
		)
		expect(screen.queryByRole('link', { name: /Démo/ })).not.toBeInTheDocument()
	})

	it('shows a demo link when there is one', () => {
		renderCard({ project: adaquiz })

		expect(screen.getByRole('link', { name: /Démo de AdaQuiz/ })).toHaveAttribute(
			'href',
			adaquiz.links.demo,
		)
	})

	it('leads to the project page', () => {
		renderCard({ project: viassist })

		expect(screen.getByRole('link', { name: 'Voir le projet Vi’Assist' })).toHaveAttribute(
			'href',
			'/projets/viassist',
		)
	})

	it('carries the active filter to the project page', () => {
		renderCard({ project: viassist, activeTag: 'react' })

		expect(screen.getByRole('link', { name: /Voir le projet/ })).toHaveAttribute(
			'href',
			'/projets/viassist?tag=react',
		)
	})

	it('reads the quest in adventure mode', () => {
		renderCard({ project: viassist, isAdventure: true })

		expect(screen.getByRole('link', { name: 'Lire la quête Vi’Assist' })).toBeInTheDocument()
	})

	it('shows the same content in both modes', () => {
		const { container, rerender } = renderCard({ project: viassist })
		const linksInDirect = screen.getAllByRole('link').length
		const itemsInDirect = container.querySelectorAll('li').length

		rerender(<ProjectCard project={viassist} isAdventure={true} />)

		expect(screen.getByRole('heading', { name: 'Vi’Assist' })).toBeInTheDocument()
		expect(screen.getAllByRole('link')).toHaveLength(linksInDirect)
		expect(container.querySelectorAll('li')).toHaveLength(itemsInDirect)
	})
})
