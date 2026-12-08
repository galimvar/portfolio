import { escapeHtml, withPageHead } from './pageHead'

const INDEX = `<head>
		<title>Rémy Lagarre · Développeur Web Fullstack</title>
		<meta
			name="description"
			content="Portfolio de Rémy Lagarre."
		/>
		<link rel="canonical" href="https://remy-lagarre.netlify.app/" />
		<meta property="og:title" content="Rémy Lagarre · Développeur Web Fullstack" />
		<meta property="og:description" content="Portfolio de Rémy Lagarre." />
		<meta property="og:url" content="https://remy-lagarre.netlify.app/" />
		<meta property="og:image" content="https://remy-lagarre.netlify.app/share/portfolio.jpg" />
		<meta property="og:image:width" content="1200" />
	</head>`

const ADALGO = {
	title: 'Adalgo · Rémy Lagarre',
	description: 'Des exercices "en trois temps" & des tests.',
	url: 'https://remy-lagarre.netlify.app/projets/adalgo',
	image: 'https://remy-lagarre.netlify.app/share/projects/adalgo.jpg',
}

describe('withPageHead', () => {
	it("writes the page's title, description, address and preview", () => {
		const page = withPageHead(INDEX, ADALGO)

		expect(page).toContain('<title>Adalgo · Rémy Lagarre</title>')
		expect(page).toContain(
			'<link rel="canonical" href="https://remy-lagarre.netlify.app/projets/adalgo" />',
		)
		expect(page).toContain('<meta property="og:title" content="Adalgo · Rémy Lagarre" />')
		expect(page).toContain(
			'<meta property="og:url" content="https://remy-lagarre.netlify.app/projets/adalgo" />',
		)
		expect(page).toContain(
			'<meta property="og:image" content="https://remy-lagarre.netlify.app/share/projects/adalgo.jpg" />',
		)
		// The description, on several lines in index.html, is found too
		expect(page).toMatch(
			/name="description"\s+content="Des exercices &quot;en trois temps&quot; &amp; des tests\."/,
		)
	})

	it('leaves the other tags alone', () => {
		expect(withPageHead(INDEX, ADALGO)).toContain(
			'<meta property="og:image:width" content="1200" />',
		)
	})

	it('fails loudly when index.html lacks a tag', () => {
		const withoutCanonical = INDEX.replace(/<link rel="canonical"[^>]*>/, '')
		expect(() => withPageHead(withoutCanonical, ADALGO)).toThrow('canonical')
	})
})

describe('escapeHtml', () => {
	it('makes quotes, ampersands and angle brackets safe', () => {
		expect(escapeHtml(`"Tom" & <Jerry>`)).toBe('&quot;Tom&quot; &amp; &lt;Jerry&gt;')
	})
})
