import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useDisclosure } from './useDisclosure'

/** Minimal disclosure: a button, a panel, and a link inside the panel. */
function TestMenu() {
	const menu = useDisclosure()
	return (
		<>
			<button
				ref={menu.buttonRef}
				type="button"
				aria-expanded={menu.isOpen}
				onClick={menu.toggle}
			>
				Menu
			</button>
			{menu.isOpen && (
				<a href="#profil" onClick={menu.close}>
					Profil
				</a>
			)}
		</>
	)
}

describe('useDisclosure', () => {
	it('starts closed', () => {
		render(<TestMenu />)
		expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute(
			'aria-expanded',
			'false',
		)
	})

	// TODO(human): write the tests for the behavior you implement.
	// Tools available:
	// - const user = userEvent.setup()       simulates a real user (the test must be `async`)
	// - await user.click(element)            clicks an element
	// - await user.keyboard('{Escape}')      presses the Escape key
	// - screen.getByRole('link', { name: 'Profil' }), screen.queryByRole(...) (null if absent)
	// - expect(element).toHaveFocus()        checks where the keyboard focus is
	it.todo('opens when the button is clicked, and closes on a second click')
	it.todo('closes when a link inside the panel is clicked')
	it.todo('closes on Escape and gives the focus back to the button')
	it.todo('ignores Escape while closed')
})
