/**
 * The site's address and its default preview (#105, docs/design.md "Référencement et
 * partage"). One place for the address: the sitemap, the canonical URLs and the previews all
 * read it. Change it here the day the portfolio gets its own domain name.
 */
export const SITE_URL = 'https://remy-lagarre.netlify.app'

/** The site's own name, after every page's title: "Adalgo · Rémy Lagarre" */
export const SITE_NAME = 'Rémy Lagarre'

/** The preview of a page with no picture of its own (1200 × 630, public/share/) */
export const DEFAULT_SHARE_IMAGE = '/share/portfolio.jpg'

/** The longest description shown whole by search engines and previews, in characters */
export const MAX_DESCRIPTION_LENGTH = 155
