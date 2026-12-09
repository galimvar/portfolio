import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PROJECTS } from '../data/projects'
import { renderApp } from '../test/renderApp'
import { asRead } from '../test/text'

const [first, second, third] = PROJECTS

describe('ProjectPage', () => {
	it('announces the loading, then shows the project', async () => {
		renderApp(`/projets/${second.slug}`)
		expect(screen.getByRole('status')).toHaveTextContent('Chargement du projet')

		expect(
			await screen.findByRole('heading', { level: 1, name: second.title }),
		).toBeInTheDocument()
		expect(screen.getByText(asRead(second.summary))).toBeInTheDocument()
	})

	it('names the browser tab after the project', async () => {
		renderApp(`/projets/${second.slug}`)

		await screen.findByRole('heading', { level: 1, name: second.title })
		await waitFor(() => expect(document.title).toBe(`${second.title} · Rémy Lagarre`))
	})

	it('says so when no project has this slug', async () => {
		renderApp('/projets/does-not-exist')

		expect(
			await screen.findByRole('heading', { level: 1, name: 'Projet introuvable' }),
		).toBeInTheDocument()
		expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
			'content',
			'noindex',
		)
	})

	it('lets search engines index a real project', async () => {
		renderApp(`/projets/${second.slug}`)

		await screen.findByRole('heading', { level: 1, name: second.title })
		expect(document.head.querySelector('meta[name="robots"]')).toBeNull()
	})

	it('links to the previous and the next project', async () => {
		renderApp(`/projets/${second.slug}`)
		const nav = await screen.findByRole('navigation', { name: 'Autres projets' })

		expect(nav).toHaveTextContent(first.title)
		expect(nav).toHaveTextContent(third.title)
	})

	it('shows the next project when the visitor follows the link', async () => {
		const user = userEvent.setup()
		renderApp(`/projets/${first.slug}`)
		await screen.findByRole('heading', { level: 1, name: first.title })

		// Same route, new slug: the page must load the new project
		await user.click(screen.getByRole('link', { name: new RegExp(second.title) }))

		expect(
			await screen.findByRole('heading', { level: 1, name: second.title }),
		).toBeInTheDocument()
	})

	it('keeps the filter on the way back and between projects', async () => {
		renderApp(`/projets/${first.slug}?tag=backend`)
		await screen.findByRole('heading', { level: 1, name: first.title })

		for (const backLink of screen.getAllByRole('link', { name: /Retour/ })) {
			expect(backLink).toHaveAttribute('href', '/?tag=backend#projets')
		}
		const nav = screen.getByRole('navigation', { name: 'Autres projets' })
		for (const link of within(nav).getAllByRole('link')) {
			expect(link.getAttribute('href')).toMatch(/\?tag=backend$/)
		}
	})
})
