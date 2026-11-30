import { render } from '@testing-library/react'
import { movePointer, nextFrame, setReducedMotion } from '../test/pointer'
import { usePointer } from './usePointer'

/** Minimal component: forwards every call of the hook to a spy. */
function Tracker({ onPointer }) {
	usePointer(onPointer)
	return null
}

describe('usePointer', () => {
	afterEach(() => vi.restoreAllMocks())

	// TODO(human): write the tests for the behavior you implement.
	// Tools available (src/test/pointer.js):
	// - const spy = vi.fn(); render(<Tracker onPointer={spy} />)
	// - movePointer(120, 80)                 simulates the mouse at x=120, y=80
	// - movePointer(120, 80, 'pointerdown')  simulates a finger tapping the screen
	// - await nextFrame()                    lets the next animation frame run (the test must be `async`)
	// - setReducedMotion(true)               the visitor prefers reduced motion (call it BEFORE render)
	// - expect(spy).toHaveBeenCalledTimes(1), expect(spy).toHaveBeenLastCalledWith({ x: 120, y: 80 })
	it.todo('calls the callback with the pointer position on the next frame')
	it.todo('calls the callback only once per frame, with the latest position')
	it.todo('also reacts to a tap on the screen')
	it.todo('does nothing when the visitor prefers reduced motion')
	it.todo('stops listening after unmount')
})
