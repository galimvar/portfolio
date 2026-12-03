import { renderHook } from '@testing-library/react'
import { countMediaListeners, setNarrowScreen } from '../test/matchMedia'
import { useMediaQuery } from './useMediaQuery'

const PHONE = '(max-width: 40rem)'

// Red until the TODO(human) of useMediaQuery is written
describe('useMediaQuery', () => {
	it('says false when the query does not match', () => {
		const { result } = renderHook(() => useMediaQuery(PHONE))

		expect(result.current).toBe(false)
	})

	it('says true from the first render when the query matches', () => {
		setNarrowScreen(true)
		const { result } = renderHook(() => useMediaQuery(PHONE))

		expect(result.current).toBe(true)
	})

	it('follows the screen when it changes, both ways', () => {
		const { result } = renderHook(() => useMediaQuery(PHONE))

		setNarrowScreen(true)
		expect(result.current).toBe(true)
		setNarrowScreen(false)
		expect(result.current).toBe(false)
	})

	it('stops listening when the component leaves the page', () => {
		const { unmount } = renderHook(() => useMediaQuery(PHONE))
		expect(countMediaListeners()).toBe(1)

		unmount()

		expect(countMediaListeners()).toBe(0)
	})
})
