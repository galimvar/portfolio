import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { TOUR_OFFER, TOUR_OFFER_AFTER_FIRE } from '../content/galimvarLines'
import { OPENING, OPENING_INTRO } from '../content/opening'
import { BURN_DURATION } from '../opening/useOpeningSequence'
import { renderApp } from '../test/renderApp'
import { asRead } from '../test/text'

const opening = () => screen.queryByRole('dialog', { name: OPENING.title })
const intro = () => screen.queryByRole('dialog', { name: 'Galimvar' })
const findIntro = () => screen.findByRole('dialog', { name: 'Galimvar' })
// The profile's title, read even when the chapter is not discovered yet (hidden in the adventure)
const profileTitle = () =>
	within(document.getElementById('profil')).getByRole('heading', { level: 2, hidden: true })

describe('OpeningScreen', () => {
	beforeEach(() => {
		localStorage.clear()
		// The guided tour's offer would join the page once the adventure is chosen
		localStorage.setItem('visite-guidee', 'done')
	})
	afterEach(() => vi.useRealTimers())

	// Red until the TODO(human) of ModeProvider is written
	it('asks a first visitor how to visit, in front of the page in direct access', () => {
		renderApp('/')

		expect(opening()).toBeInTheDocument()
		expect(
			screen.getByRole('button', { name: 'Voir le portfolio' }),
		).toHaveAccessibleDescription(OPENING.choices[0].text)
		// What search engine robots see: they never click
		expect(profileTitle()).toHaveTextContent('Profil')
	})

	it('leaves nothing in storage while the visitor has not chosen', () => {
		renderApp('/')

		expect(localStorage.getItem('mode')).toBeNull()
	})

	it('starts the adventure, and remembers the choice', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Commencer l’aventure' }))

		expect(opening()).toBeNull()
		expect(profileTitle()).toHaveTextContent('Les origines')
		expect(localStorage.getItem('mode')).toBe('aventure')
	})

	it('lets Galimvar welcome the adventurer, and waits until they are ready', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Commencer l’aventure' }))

		expect(await findIntro()).toHaveAccessibleDescription(/Bienvenue, âme voyageuse/)
		expect(screen.getByRole('button', { name: OPENING_INTRO.ignite })).toBeInTheDocument()
	})

	it('does not offer the guided tour before the end of the welcome', async () => {
		localStorage.removeItem('visite-guidee')
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Commencer l’aventure' }))
		await findIntro()
		expect(screen.queryByRole('button', { name: 'Oui, guide-moi' })).toBeNull()

		// Red until the TODO(human) of useOpeningSequence is written
		await user.click(screen.getByRole('button', { name: 'Passer' }))

		expect(intro()).toBeNull()
		expect(screen.getByRole('button', { name: 'Oui, guide-moi' })).toBeInTheDocument()
		// No fire seen: Galimvar offers the tour as usual
		expect(screen.getByText(asRead(TOUR_OFFER.text))).toBeInTheDocument()
	})

	it('lets Galimvar apologise for the fire, before offering the tour', async () => {
		localStorage.removeItem('visite-guidee')
		vi.useFakeTimers({ shouldAdvanceTime: true })
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
		renderApp('/')
		const expression = (name) =>
			document.querySelector(`img[src="/galimvar/expressions/${name}.webp"]`)

		await user.click(screen.getByRole('button', { name: 'Commencer l’aventure' }))
		await findIntro()
		await user.click(screen.getByRole('button', { name: OPENING_INTRO.ignite }))
		act(() => vi.advanceTimersByTime(BURN_DURATION))
		const [apology, offer] = TOUR_OFFER_AFTER_FIRE

		// Shocked first: one bubble, read at the visitor's pace
		expect(screen.getByText(asRead(apology.text))).toBeInTheDocument()
		expect(expression('choque')).toBeInTheDocument()
		expect(screen.queryByRole('button', { name: 'Oui, guide-moi' })).toBeNull()

		await user.click(screen.getByRole('button', { name: apology.reply }))

		// Then he speaks again, and offers the tour
		expect(screen.getByText(asRead(offer.text))).toBeInTheDocument()
		expect(expression('choque')).toBeNull()
		expect(expression('parle')).toBeInTheDocument()
		expect(screen.getByRole('button', { name: 'Oui, guide-moi' })).toBeInTheDocument()
	})

	it('skips the welcome with Escape, and leaves the visitor on the content', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Commencer l’aventure' }))
		await findIntro()
		await user.keyboard('{Escape}')

		expect(intro()).toBeNull()
		expect(document.getElementById('contenu')).toHaveFocus()
		expect(localStorage.getItem('mode')).toBe('aventure')
	})

	it('burns the parchment, then lets the first chapter in', async () => {
		vi.useFakeTimers({ shouldAdvanceTime: true })
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Commencer l’aventure' }))
		await findIntro()
		await user.click(screen.getByRole('button', { name: OPENING_INTRO.ignite }))
		expect(intro()).toHaveAttribute('data-phase', 'burning')

		act(() => vi.advanceTimersByTime(BURN_DURATION))

		expect(intro()).toBeNull()
		expect(document.getElementById('contenu')).toHaveFocus()
	})

	it('leaves the visitor on the content after choosing the direct access', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.click(screen.getByRole('button', { name: 'Voir le portfolio' }))

		expect(intro()).toBeNull()
		expect(document.getElementById('contenu')).toHaveFocus()
	})

	it('chooses the direct access with Escape', async () => {
		const user = userEvent.setup()
		renderApp('/')

		await user.keyboard('{Escape}')

		expect(opening()).toBeNull()
		expect(profileTitle()).toHaveTextContent('Profil')
		expect(localStorage.getItem('mode')).toBe('direct')
	})

	it('is not shown again to a visitor who has already chosen', () => {
		localStorage.setItem('mode', 'aventure')
		renderApp('/')

		expect(opening()).toBeNull()
		expect(profileTitle()).toHaveTextContent('Les origines')
	})

	it.each(['/#contact', '/projets/adaquiz'])(
		'lets a direct link (%s) open what it points to, in direct access',
		(url) => {
			renderApp(url)

			expect(opening()).toBeNull()
			expect(document.documentElement.dataset.mode).toBe('direct')
			expect(localStorage.getItem('mode')).toBeNull()
		},
	)

	it('counts the switch in the header as a choice, even for the mode already shown', async () => {
		const user = userEvent.setup()
		renderApp('/#contact')

		await user.click(screen.getByRole('button', { name: 'Accès direct' }))

		expect(localStorage.getItem('mode')).toBe('direct')
	})
})
