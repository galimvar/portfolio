/**
 * Sends the contact form to Netlify Forms (#74).
 * Netlify knows the "contact" form from the hidden copy in index.html, read at build
 * time; here, the same fields go to "/" as a classic form would send them.
 * Outside Netlify (npm run dev), there is no form to receive them: the sending fails.
 *
 * @param {Record<string, string>} fields the visitor's fields, and the honeypot
 * @returns {Promise<void>} rejects when the message did not arrive
 */
export async function sendContact(fields) {
	const response = await fetch('/', {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({ 'form-name': 'contact', ...fields }).toString(),
	})

	if (!response.ok) {
		throw new Error(`Contact form not sent: ${response.status}`)
	}
}
