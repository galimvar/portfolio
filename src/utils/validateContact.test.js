import { validateContact } from './validateContact'

const valid = {
	name: 'Camille Martin',
	company: '',
	email: 'camille@atelier.fr',
	message: 'Bonjour Rémy',
}

// Red until the TODO(human) of validateContact is written
describe('validateContact', () => {
	it('finds nothing wrong in a complete form, without a company', () => {
		expect(validateContact(valid)).toEqual({})
	})

	it('asks for every required field of an empty form, never the company', () => {
		expect(validateContact({ name: '', company: '', email: '', message: '' })).toEqual({
			name: 'missing',
			email: 'missing',
			message: 'missing',
		})
	})

	it('takes a field of spaces only for an empty one', () => {
		expect(validateContact({ ...valid, name: '   ', message: '\n\n' })).toEqual({
			name: 'missing',
			message: 'missing',
		})
	})

	it.each(['camille', 'camille@', 'camille@atelier', '@atelier.fr', 'camille atelier@a.fr'])(
		'rejects the address "%s"',
		(email) => {
			expect(validateContact({ ...valid, email })).toEqual({ email: 'invalid' })
		},
	)

	it('accepts an address surrounded by spaces', () => {
		expect(validateContact({ ...valid, email: ' camille@atelier.fr ' })).toEqual({})
	})
})
