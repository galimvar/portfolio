import { screen, within } from '@testing-library/react'
import { PROFILE } from '../content/profile'
import { discoverEveryChapter } from '../test/adventure'
import { renderApp } from '../test/renderApp'
import { asRead } from '../test/text'

const chapter = () => within(document.getElementById('profil'))

function renderIn(mode) {
	localStorage.clear()
	localStorage.setItem('mode', mode)
	// In the adventure, every chapter discovered: these tests are about the content
	discoverEveryChapter()
	// The guided tour's offer would cover the page
	localStorage.setItem('visite-guidee', 'done')
	renderApp('/')
}

describe('ProfileChapter', () => {
	it('presents Rémy, with his photo and what he is looking for', () => {
		renderIn('direct')

		expect(chapter().getByRole('img', { name: PROFILE.photo.alt })).toBeInTheDocument()
		expect(chapter().getByText(asRead(PROFILE.intro))).toBeInTheDocument()
		expect(
			chapter().getByRole('heading', { level: 3, name: 'Ouvert aux opportunités' }),
		).toBeInTheDocument()
	})

	// Red until the TODO(human) of formatPeriod is written
	it('tells the journey in order, from the most recent, with its periods', () => {
		renderIn('direct')

		const timeline = chapter().getByRole('list', { name: 'Parcours' })
		const steps = within(timeline).getAllByRole('listitem')
		expect(steps).toHaveLength(PROFILE.journey.length)
		expect(steps[0]).toHaveTextContent(/^2026 – aujourd’hui\s*Ada Tech School, Nantes/)
		// A single year is shown once
		expect(steps[4]).toHaveTextContent(/^2014\s*BPJEPS/)
		expect(steps.at(-1)).toHaveTextContent(/^2007 – 2009\s*BTS/)
	})

	it('keeps the same content in adventure mode, as a chronicle', () => {
		renderIn('aventure')

		expect(
			chapter().getByRole('heading', { level: 3, name: 'La chronique du voyageur' }),
		).toBeInTheDocument()
		expect(chapter().getByText(asRead(PROFILE.intro))).toBeInTheDocument()
		expect(screen.queryByRole('heading', { name: 'Parcours' })).not.toBeInTheDocument()
	})
})
