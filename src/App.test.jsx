import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from './test/renderApp'

describe('App', () => {
	it('renders the owner name as main heading on the home page', () => {
		renderApp('/')
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Rémy Lagarre')
	})

	it('names the logo starting with what it shows (WCAG 2.5.3, #104)', () => {
		renderApp('/')
		// A voice command "click R L" finds it; a screen reader still hears whose site it is
		expect(
			screen.getByRole('link', { name: 'R · L, Rémy Lagarre, accueil' }),
		).toBeInTheDocument()
	})

	it('renders a not found page for an unknown route', () => {
		renderApp('/nimporte-quoi')
		expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeInTheDocument()
		// Answered with a 200 by Netlify: search engines must not index it
		expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
			'content',
			'noindex',
		)
	})

	it('names the browser tab after the missing page', async () => {
		renderApp('/nimporte-quoi')
		await waitFor(() => expect(document.title).toBe('Page introuvable · Rémy Lagarre'))
	})

	it('renders the project page for /projets/:slug', () => {
		renderApp('/projets/adalgo')
		// The page itself is tested in pages/ProjectPage.test.jsx
		expect(screen.getByText('Chargement du projet…')).toBeInTheDocument()
	})
})

describe('Visit mode', () => {
	it('switches the navigation between scene names and classic section names', async () => {
		const user = userEvent.setup()
		renderApp('/')
		const nav = screen.getByRole('navigation', { name: 'Navigation principale' })

		await user.click(screen.getByRole('button', { name: 'Accès direct' }))
		expect(within(nav).getByRole('link', { name: 'Projets' })).toBeInTheDocument()
		expect(screen.getByRole('button', { name: 'Accès direct' })).toHaveAttribute(
			'aria-pressed',
			'true',
		)

		await user.click(screen.getByRole('button', { name: 'Mode aventure' }))
		expect(within(nav).getByRole('link', { name: 'Les exploits' })).toBeInTheDocument()
	})

	it('shows the ambiance stage in adventure mode only', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Mode aventure' }))
		expect(screen.getByTestId('ambiance')).toBeInTheDocument()

		await user.click(screen.getByRole('button', { name: 'Accès direct' }))
		expect(screen.queryByTestId('ambiance')).not.toBeInTheDocument()
	})
})
