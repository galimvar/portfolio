import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TagFilter from './TagFilter'

function renderFilter(activeTag = null) {
	const onChange = vi.fn()
	render(<TagFilter technologies={['react', 'java']} activeTag={activeTag} onChange={onChange} />)
	return { onChange }
}

describe('TagFilter', () => {
	it('shows "Tous" and the categories first, then the technologies', () => {
		renderFilter()

		const categories = screen.getByRole('group', { name: 'Filtrer par catégorie' })
		expect(
			within(categories)
				.getAllByRole('button')
				.map((button) => button.textContent),
		).toEqual(['Tous', 'Frontend', 'Backend'])
		const technologies = screen.getByRole('group', { name: 'Filtrer par technologie' })
		expect(
			within(technologies)
				.getAllByRole('button')
				.map((button) => button.textContent),
		).toEqual(['React', 'Java'])
	})

	it('marks only the active filter as pressed', () => {
		renderFilter('java')

		expect(screen.getByRole('button', { name: 'Java' })).toHaveAttribute('aria-pressed', 'true')
		expect(screen.getByRole('button', { name: 'Tous' })).toHaveAttribute(
			'aria-pressed',
			'false',
		)
	})

	it('marks "Tous" as pressed when no filter is active', () => {
		renderFilter(null)

		expect(screen.getByRole('button', { name: 'Tous' })).toHaveAttribute('aria-pressed', 'true')
	})

	it('reports the chosen filter, and null for "Tous"', async () => {
		const user = userEvent.setup()
		const { onChange } = renderFilter('java')

		await user.click(screen.getByRole('button', { name: 'Backend' }))
		expect(onChange).toHaveBeenLastCalledWith('backend')

		await user.click(screen.getByRole('button', { name: 'Tous' }))
		expect(onChange).toHaveBeenLastCalledWith(null)
	})
})
