import { act, renderHook } from '@testing-library/react'
import { StrictMode } from 'react'
import { vi } from 'vitest'
import { setMatchingQueries } from '../test/matchMedia'
import { BURN_DURATION, CALM_DURATION, useOpeningSequence } from './useOpeningSequence'

/** Renders the hook inside <StrictMode>, like the app: every effect runs twice in development */
function renderSequence(onDone) {
	return renderHook(({ done }) => useOpeningSequence(done), {
		initialProps: { done: onDone },
		wrapper: StrictMode,
	})
}

/** Lets the fake clock run, as if this many milliseconds had passed */
function wait(ms) {
	act(() => vi.advanceTimersByTime(ms))
}

describe('useOpeningSequence', () => {
	beforeEach(() => vi.useFakeTimers())
	afterEach(() => vi.useRealTimers())

	it('lets Galimvar speak until the visitor is ready', () => {
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		wait(60_000)

		expect(result.current.phase).toBe('speaking')
		expect(onDone).not.toHaveBeenCalled()
	})

	it('burns the parchment, then lets the chapter in', () => {
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		act(() => result.current.ignite())
		expect(result.current.phase).toBe('burning')

		wait(BURN_DURATION - 1)
		expect(onDone).not.toHaveBeenCalled()

		wait(1)
		expect(onDone).toHaveBeenCalledTimes(1)
	})

	it('only lights the fire once: a second click does not make it last longer', () => {
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		act(() => result.current.ignite())
		wait(1000)
		act(() => result.current.ignite())
		wait(BURN_DURATION - 1000)

		expect(onDone).toHaveBeenCalledTimes(1)
	})

	it('only fades the parchment when the visitor asks for reduced motion', () => {
		setMatchingQueries((query) => query.includes('prefers-reduced-motion'))
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		expect(result.current.isCalm).toBe(true)
		act(() => result.current.ignite())
		wait(CALM_DURATION)

		expect(onDone).toHaveBeenCalledTimes(1)
	})

	it('skips the scene at once, while Galimvar speaks', () => {
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		act(() => result.current.skip())

		expect(onDone).toHaveBeenCalledTimes(1)
	})

	it('skips the fire too, and does not end the scene a second time later', () => {
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		act(() => result.current.ignite())
		wait(500)
		act(() => result.current.skip())
		wait(BURN_DURATION)

		expect(onDone).toHaveBeenCalledTimes(1)
	})

	it('tells that the visitor saw the fire, when it burnt to the end', () => {
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		act(() => result.current.ignite())
		wait(BURN_DURATION)

		expect(onDone).toHaveBeenCalledWith({ hasBurnt: true })
	})

	it('tells that the visitor saw no fire, when they skipped while Galimvar spoke', () => {
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		act(() => result.current.skip())

		expect(onDone).toHaveBeenCalledWith({ hasBurnt: false })
	})

	it('tells that the visitor saw no fire, with reduced motion', () => {
		setMatchingQueries((query) => query.includes('prefers-reduced-motion'))
		const onDone = vi.fn()
		const { result } = renderSequence(onDone)

		act(() => result.current.ignite())
		wait(CALM_DURATION)

		expect(onDone).toHaveBeenCalledWith({ hasBurnt: false })
	})

	it('stops the countdown when the intro leaves the page', () => {
		const onDone = vi.fn()
		const { result, unmount } = renderSequence(onDone)

		act(() => result.current.ignite())
		unmount()
		wait(BURN_DURATION)

		expect(onDone).not.toHaveBeenCalled()
	})

	it('keeps counting when the parent gives a new onDone on each render', () => {
		const first = vi.fn()
		const second = vi.fn()
		const { result, rerender } = renderSequence(first)

		act(() => result.current.ignite())
		wait(2000)
		rerender({ done: second })
		wait(BURN_DURATION - 2000)

		// The fire lasted its normal time, and the scene ended once
		expect(first.mock.calls.length + second.mock.calls.length).toBe(1)
	})
})
