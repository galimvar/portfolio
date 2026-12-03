import { sendContact } from './contactService'

describe('sendContact', () => {
	afterEach(() => {
		vi.unstubAllGlobals()
	})

	it('posts the fields to Netlify Forms, as a classic form would', async () => {
		const fetch = vi.fn().mockResolvedValue({ ok: true })
		vi.stubGlobal('fetch', fetch)

		await sendContact({ name: 'Camille', message: 'Bonjour & bienvenue' })

		const [url, options] = fetch.mock.calls[0]
		expect(url).toBe('/')
		expect(options.method).toBe('POST')
		expect(options.headers['Content-Type']).toBe('application/x-www-form-urlencoded')
		expect(Object.fromEntries(new URLSearchParams(options.body))).toEqual({
			'form-name': 'contact',
			name: 'Camille',
			message: 'Bonjour & bienvenue',
		})
	})

	it('fails when Netlify does not accept the message', async () => {
		vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))

		await expect(sendContact({ name: 'Camille' })).rejects.toThrow('404')
	})
})
