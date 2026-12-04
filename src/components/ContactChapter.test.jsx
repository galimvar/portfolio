import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { discoverEveryChapter } from '../test/adventure'
import { renderApp } from '../test/renderApp'

const chapter = () => within(document.getElementById('contact'))

function renderIn(mode) {
	localStorage.clear()
	localStorage.setItem('mode', mode)
	// In the adventure, every chapter discovered: these tests are about the content
	discoverEveryChapter()
	// The guided tour's offer would cover the page
	localStorage.setItem('visite-guidee', 'done')
	renderApp('/')
}

/** A fetch whose answer comes when the test decides */
function pendingFetch() {
	let answer
	const fetch = vi.fn(
		() =>
			new Promise((resolve) => {
				answer = resolve
			}),
	)
	vi.stubGlobal('fetch', fetch)
	return { fetch, answer: (response) => answer(response) }
}

async function fillForm(user) {
	await user.type(chapter().getByLabelText('Nom'), 'Camille Martin')
	await user.type(chapter().getByLabelText('E-mail'), 'camille@atelier.fr')
	await user.type(chapter().getByLabelText('Message'), 'Bonjour Rémy')
}

describe('ContactChapter', () => {
	afterEach(() => {
		vi.unstubAllGlobals()
	})

	it('offers LinkedIn, GitHub and the CV', () => {
		renderIn('direct')

		expect(chapter().getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
			'href',
			'https://www.linkedin.com/in/remy-lagarre',
		)
		expect(chapter().getByRole('link', { name: /Télécharger mon CV/ })).toHaveAttribute(
			'download',
		)
	})

	// Red until the TODO(human) of handleSubmit (and of validateContact) is written
	it('sends nothing with wrong fields, says why, and goes to the first one', async () => {
		const user = userEvent.setup()
		const { fetch } = pendingFetch()
		renderIn('direct')

		await user.type(chapter().getByLabelText('E-mail'), 'camille@atelier')
		await user.click(chapter().getByRole('button', { name: 'Envoyer' }))

		const name = chapter().getByLabelText('Nom')
		expect(name).toHaveAttribute('aria-invalid', 'true')
		expect(name).toHaveAccessibleDescription('Indiquez votre nom.')
		expect(chapter().getByLabelText('E-mail')).toHaveAccessibleDescription(
			'Cette adresse e-mail semble incomplète, par exemple nom@domaine.fr.',
		)
		expect(chapter().getByLabelText('Entreprise (facultatif)')).not.toHaveAttribute(
			'aria-invalid',
		)
		expect(name).toHaveFocus()
		expect(fetch).not.toHaveBeenCalled()
	})

	it('sends the message once, then makes way for a confirmation', async () => {
		const user = userEvent.setup()
		const { fetch, answer } = pendingFetch()
		renderIn('direct')
		await fillForm(user)

		const button = chapter().getByRole('button', { name: 'Envoyer' })
		await user.click(button)
		expect(button).toHaveTextContent('Envoi en cours…')
		expect(button).toHaveAttribute('aria-disabled', 'true')

		// A second click while sending: the visitor must not send it twice
		await user.click(button)
		expect(fetch).toHaveBeenCalledTimes(1)
		expect(new URLSearchParams(fetch.mock.calls[0][1].body).get('email')).toBe(
			'camille@atelier.fr',
		)

		answer({ ok: true })
		const confirmation = await chapter().findByText('Message envoyé, merci !')
		expect(chapter().queryByRole('button', { name: 'Envoyer' })).toBeNull()
		expect(confirmation.parentElement).toHaveFocus()
	})

	it('keeps every field when the sending fails, and points to LinkedIn', async () => {
		const user = userEvent.setup()
		const { answer } = pendingFetch()
		renderIn('direct')
		await fillForm(user)

		await user.click(chapter().getByRole('button', { name: 'Envoyer' }))
		answer({ ok: false, status: 500 })

		const alert = await screen.findByRole('alert')
		expect(within(alert).getByRole('link', { name: /LinkedIn/ })).toBeInTheDocument()
		expect(chapter().getByLabelText('Message')).toHaveValue('Bonjour Rémy')
		expect(chapter().getByRole('button', { name: 'Envoyer' })).not.toHaveAttribute(
			'aria-disabled',
			'true',
		)
	})

	it('speaks as the role-playing game in adventure mode, the same fields', () => {
		renderIn('aventure')

		expect(chapter().getByLabelText('Ta guilde (entreprise, facultatif)')).toBeInTheDocument()
		expect(chapter().getByRole('button', { name: 'Envoyer le hibou' })).toBeInTheDocument()
		expect(chapter().getByRole('link', { name: /Emporter mon CV/ })).toBeInTheDocument()
	})
})
