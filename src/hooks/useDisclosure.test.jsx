import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useDisclosure } from './useDisclosure'

/** Minimal disclosure: a button, a panel, and a link inside the panel. */
function TestMenu() {
	const menu = useDisclosure()
	return (
		<>
			<p>Texte de la page</p>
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

/** Same disclosure, with the button and the panel inside the container the hook watches. */
function TestMenuWithContainer() {
	const menu = useDisclosure()
	return (
		<>
			<p>Texte de la page</p>
			<div ref={menu.containerRef}>
				<button
					ref={menu.buttonRef}
					type="button"
					aria-expanded={menu.isOpen}
					onClick={menu.toggle}
				>
					Menu
				</button>
				{menu.isOpen && <span>Panneau</span>}
			</div>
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

	it('opens when the button is clicked, and closes on a second click', async () => {
		render(<TestMenu />)
		const user = userEvent.setup()
		const button = screen.getByRole('button', { name: 'Menu' })
		await user.click(button)
		expect(button).toHaveAttribute('aria-expanded', 'true')
		await user.click(button)
		expect(button).toHaveAttribute('aria-expanded', 'false')
	})
	it('closes when a link inside the panel is clicked', async () => {
		// On mobile, choosing a destination must close the menu: otherwise it would
		// keep covering the section the page just scrolled to
		const user = userEvent.setup()
		render(<TestMenu />)
		const button = screen.getByRole('button', { name: 'Menu' })

		await user.click(button)
		await user.click(screen.getByRole('link', { name: 'Profil' }))

		expect(button).toHaveAttribute('aria-expanded', 'false')
		// queryByRole returns null instead of throwing when nothing matches:
		// the right tool to check that something is NOT in the page
		expect(screen.queryByRole('link', { name: 'Profil' })).not.toBeInTheDocument()
	})

	it('closes on Escape and gives the focus back to the button', async () => {
		// The keyboard timeline: open the menu, Tab into it, press Escape.
		// The link the focus was on disappears with the menu: without .focus() on the
		// button, the keyboard user would be sent back to the top of the page.
		const user = userEvent.setup()
		render(<TestMenu />)
		const button = screen.getByRole('button', { name: 'Menu' })

		await user.click(button)
		await user.tab() // moves the focus to the next focusable element: the link
		expect(screen.getByRole('link', { name: 'Profil' })).toHaveFocus()

		await user.keyboard('{Escape}')

		expect(button).toHaveAttribute('aria-expanded', 'false')
		expect(button).toHaveFocus()
	})

	it('does not give the focus back to the button after a link click', async () => {
		// After choosing a destination, the visitor goes on reading: pulling the focus
		// back up to the menu button would be surprising
		const user = userEvent.setup()
		render(<TestMenu />)
		const button = screen.getByRole('button', { name: 'Menu' })

		await user.click(button)
		await user.click(screen.getByRole('link', { name: 'Profil' }))

		expect(button).not.toHaveFocus()
	})

	it('ignores Escape while closed', async () => {
		// The Escape listener only exists while the menu is open (the `if (!isOpen) return`
		// of the effect): pressing Escape on a closed menu changes nothing
		const user = userEvent.setup()
		render(<TestMenu />)
		const button = screen.getByRole('button', { name: 'Menu' })

		await user.keyboard('{Escape}')

		expect(button).toHaveAttribute('aria-expanded', 'false')
		expect(button).not.toHaveFocus()
	})

	it('removes the Escape listener once closed', async () => {
		// Open then close: the cleanup of the effect must remove the listener.
		// If it did not, an old listener would still react to Escape and steal the focus.
		const user = userEvent.setup()
		render(<TestMenu />)
		const button = screen.getByRole('button', { name: 'Menu' })

		await user.click(button) // open: listener added
		await user.click(button) // close: listener removed by the cleanup
		await user.tab() // focus leaves the button
		await user.keyboard('{Escape}')

		expect(button).not.toHaveFocus()
	})

	// Red until the TODO(human) of useDisclosure is written
	describe('click outside', () => {
		it('closes when the visitor clicks outside the menu', async () => {
			const user = userEvent.setup()
			render(<TestMenuWithContainer />)
			const button = screen.getByRole('button', { name: 'Menu' })

			await user.click(button)
			await user.click(screen.getByText('Texte de la page'))

			expect(button).toHaveAttribute('aria-expanded', 'false')
			// The visitor chose to look elsewhere: the focus is not pulled back to the menu
			expect(button).not.toHaveFocus()
		})

		it('stays open when the visitor clicks inside the panel', async () => {
			const user = userEvent.setup()
			render(<TestMenuWithContainer />)
			const button = screen.getByRole('button', { name: 'Menu' })

			await user.click(button)
			await user.click(screen.getByText('Panneau'))

			expect(button).toHaveAttribute('aria-expanded', 'true')
		})

		it('closes on a second click on the button, without reopening', async () => {
			// The outside listener and the button's own toggle must not fight
			const user = userEvent.setup()
			render(<TestMenuWithContainer />)
			const button = screen.getByRole('button', { name: 'Menu' })

			await user.click(button)
			await user.click(button)

			expect(button).toHaveAttribute('aria-expanded', 'false')
		})

		it('keeps working without a container', async () => {
			// The header does not attach containerRef: a click elsewhere must not crash
			const user = userEvent.setup()
			render(<TestMenu />)
			const button = screen.getByRole('button', { name: 'Menu' })

			await user.click(button)
			await user.click(screen.getByText('Texte de la page'))

			expect(button).toHaveAttribute('aria-expanded', 'true')
		})
	})
})
