import { render } from '@testing-library/react'
import { movePointer, nextFrame, setReducedMotion } from '../test/pointer'
import { usePointer } from './usePointer'

/*
 * How these tests work
 * --------------------
 * usePointer listens to the pointer on `window`, and calls our callback at most once
 * per frame (requestAnimationFrame), with the latest position.
 *
 * - movePointer(x, y) dispatches a real `pointermove` event on window, like a mouse would.
 * - nextFrame() waits until the browser runs the next animation frame: that is when
 *   the hook calls the callback. Tests using it must be `async` and `await` it.
 * - The callback is a spy, vi.fn(): it records every call, so we can check how many
 *   times it was called (toHaveBeenCalledTimes) and with what (toHaveBeenLastCalledWith).
 */

/** Minimal component: forwards every call of the hook to the spy it receives. */
function Tracker({ onPointer }) {
	usePointer(onPointer)
	return null
}

describe('usePointer', () => {
	// setReducedMotion replaces window.matchMedia: put the original back after each test
	afterEach(() => vi.restoreAllMocks())

	it('calls the callback with the pointer position on the next frame, not before', async () => {
		const spy = vi.fn()
		render(<Tracker onPointer={spy} />)

		movePointer(120, 80)
		// The frame has not run yet: nothing must have been called synchronously
		expect(spy).not.toHaveBeenCalled()

		await nextFrame()
		expect(spy).toHaveBeenCalledTimes(1)
		expect(spy).toHaveBeenLastCalledWith({ x: 120, y: 80 })
	})

	it('calls the callback only once per frame, with the latest position', async () => {
		// The heart of the hook: three moves before the frame = one single call,
		// with the LAST position (this is the test that caught the closure bug)
		const spy = vi.fn()
		render(<Tracker onPointer={spy} />)

		movePointer(10, 10)
		movePointer(20, 20)
		movePointer(30, 30)
		await nextFrame()

		expect(spy).toHaveBeenCalledTimes(1)
		expect(spy).toHaveBeenLastCalledWith({ x: 30, y: 30 })
	})

	it('schedules a new frame once the previous one has run', async () => {
		// If frameId were not set back to null after the frame, the hook would believe
		// a frame is still scheduled, and never call the callback again
		const spy = vi.fn()
		render(<Tracker onPointer={spy} />)

		movePointer(10, 10)
		await nextFrame()
		movePointer(50, 50)
		await nextFrame()

		expect(spy).toHaveBeenCalledTimes(2)
		expect(spy).toHaveBeenLastCalledWith({ x: 50, y: 50 })
	})

	it('also reacts to a tap on the screen', async () => {
		// On mobile, a finger can tap without moving: only `pointerdown` is fired
		const spy = vi.fn()
		render(<Tracker onPointer={spy} />)

		movePointer(200, 300, 'pointerdown')
		await nextFrame()

		expect(spy).toHaveBeenLastCalledWith({ x: 200, y: 300 })
	})

	it('does nothing when the visitor prefers reduced motion', async () => {
		// Must be called BEFORE render: the hook checks the preference when it mounts
		setReducedMotion(true)
		const spy = vi.fn()
		render(<Tracker onPointer={spy} />)

		movePointer(120, 80)
		await nextFrame()

		expect(spy).not.toHaveBeenCalled()
	})

	it('does not call the callback after unmount, even if a frame was pending', async () => {
		// The timeline of cancelAnimationFrame: a frame is booked, then the component
		// disappears before the frame runs. Without cancelAnimationFrame, the booked
		// frame would still call the callback of a component that no longer exists.
		const spy = vi.fn()
		const { unmount } = render(<Tracker onPointer={spy} />)

		movePointer(10, 10) // books a frame
		unmount() // cleanup: listeners removed, booked frame cancelled
		await nextFrame()

		expect(spy).not.toHaveBeenCalled()
	})

	it('stops listening after unmount', async () => {
		// removeEventListener: new moves after unmount are not even received
		const spy = vi.fn()
		const { unmount } = render(<Tracker onPointer={spy} />)

		unmount()
		movePointer(10, 10)
		await nextFrame()

		expect(spy).not.toHaveBeenCalled()
	})

	it('always calls the latest callback, without restarting the listeners', async () => {
		// The role of callbackRef: when the parent re-renders with a new callback,
		// the listeners stay in place but call the new version
		const firstSpy = vi.fn()
		const secondSpy = vi.fn()
		const { rerender } = render(<Tracker onPointer={firstSpy} />)

		rerender(<Tracker onPointer={secondSpy} />)
		movePointer(10, 10)
		await nextFrame()

		expect(firstSpy).not.toHaveBeenCalled()
		expect(secondSpy).toHaveBeenLastCalledWith({ x: 10, y: 10 })
	})
})
