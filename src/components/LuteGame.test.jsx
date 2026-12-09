import { act, fireEvent, render, screen } from '@testing-library/react'
import { LUTE_TEXTS, MELODIES } from '../content/lute'
import LuteGame from './LuteGame'
import { asRead } from '../test/text'

// The melodies are played with fake timers, moved forward by the tests. user-event waits on
// real timers between its steps, so the events are fired directly here.

/** Lets Galimvar play the whole melody: every string lights up, then it is the visitor's turn */
const listen = () => act(() => vi.runAllTimers())

/** Plays strings with the keys 1 to 4 */
const playKeys = (strings) => {
	for (const string of strings) fireEvent.keyDown(document, { key: String(string) })
}

const status = () => screen.getByRole('status')

/** A string that is not the first note of the melody */
const wrongFirstNote = (melody) => (melody[0] === 1 ? 2 : 1)

// Red until the TODO(human) of checkMelody (and of getHint, for the hints) is written
describe('LuteGame', () => {
	beforeEach(() => vi.useFakeTimers())
	afterEach(() => vi.useRealTimers())

	it('shows the four strings', () => {
		render(<LuteGame onWin={() => {}} />)

		for (const name of ['Corde 1, Mi', 'Corde 2, La', 'Corde 3, Ré', 'Corde 4, Sol']) {
			expect(screen.getByRole('button', { name })).toBeInTheDocument()
		}
	})

	it('lets Galimvar play first, and ignores the strings meanwhile', () => {
		render(<LuteGame onWin={() => {}} />)

		expect(status()).toHaveTextContent('Mélodie 1 / 3 · Galimvar joue, écoute bien…')
		expect(screen.getByRole('button', { name: 'Corde 1, Mi' })).toHaveAttribute(
			'aria-disabled',
			'true',
		)

		playKeys([MELODIES[0][0]])
		listen()

		expect(status()).toHaveTextContent('à toi de jouer : 0 note sur 3')
	})

	it('counts the right notes, with the keys or a click, then moves to the next melody', () => {
		render(<LuteGame onWin={() => {}} />)
		listen()

		playKeys(MELODIES[0].slice(0, 2))
		expect(status()).toHaveTextContent('à toi de jouer : 2 notes sur 3')

		fireEvent.click(
			screen.getByRole('button', { name: new RegExp(`^Corde ${MELODIES[0][2]},`) }),
		)
		expect(status()).toHaveTextContent('Mélodie 2 / 3 · Galimvar joue')
	})

	it('replays the melody after a wrong note, with hints after 2 then 4 failures', () => {
		render(<LuteGame onWin={() => {}} />)
		// The hints are written for the melody being played, here the first one;
		// on screen, a line break is only white space, as in the bubble's text content
		const [firstHint, secondHint] = LUTE_TEXTS.hints.map((write) =>
			write(MELODIES[0]).replace(/\s+/g, ' '),
		)
		// Galimvar's bubble
		const hint = () => screen.getByText('Indice de Galimvar').parentElement

		for (let failure = 1; failure <= 4; failure++) {
			listen()
			playKeys([wrongFirstNote(MELODIES[0])])
			expect(status()).toHaveTextContent('Mélodie 1 / 3 · Fausse note !')

			if (failure === 1) expect(screen.queryByText('Indice de Galimvar')).toBeNull()
			if (failure === 2 || failure === 3) expect(hint()).toHaveTextContent(firstHint)
			if (failure === 4) expect(hint()).toHaveTextContent(secondHint)
		}
	})

	it('is won after the third melody: Galimvar speaks, and the lute can be taken', () => {
		const onWin = vi.fn()
		render(<LuteGame onWin={onWin} />)

		for (const melody of MELODIES) {
			listen()
			playKeys(melody)
		}

		expect(screen.getByText(asRead(LUTE_TEXTS.victory.text))).toBeInTheDocument()
		fireEvent.click(screen.getByRole('button', { name: 'Emporter le luth' }))
		expect(onWin).toHaveBeenCalledOnce()
	})

	it('has the sound off by default, and a button to turn it on', () => {
		render(<LuteGame onWin={() => {}} />)
		const sound = screen.getByRole('button', { name: 'Son' })

		expect(sound).toHaveAttribute('aria-pressed', 'false')
		fireEvent.click(sound)
		expect(sound).toHaveAttribute('aria-pressed', 'true')
	})
})
