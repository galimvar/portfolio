import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { SITE_URL } from './src/seo/site.js'

/** Writes the site's address into index.html, where it says %SITE_URL% (#105) */
const siteUrl = () => ({
	name: 'site-url',
	transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL),
})

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), siteUrl()],
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: './src/test/setup.js',
	},
})
