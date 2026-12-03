/**
 * Checks the contact form before sending it (#74).
 * Returns one error code per wrong field, nothing for a right one; the component turns
 * each code into a message in the visitor's mode (CONTACT_TEXTS[mode].errors).
 *
 * validateContact({ name: '', company: '', email: 'camille@atelier', message: 'Bonjour' })
 * is { name: 'missing', email: 'invalid' }
 *
 * @param {{ name: string, company: string, email: string, message: string }} values
 * @returns {{ name?: 'missing', email?: 'missing' | 'invalid', message?: 'missing' }}
 */
export function validateContact(values) {
	const errors = {}
	if (values.name.trim() === '') {
		errors.name = 'missing'
	}
	if (values.email.trim() === '') {
		errors.email = 'missing'
	} else if (!values.email.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
		errors.email = 'invalid'
	}
	if (values.message.trim() === '') {
		errors.message = 'missing'
	}

	return errors
}
