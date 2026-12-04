/**
 * Twelve runes of the Elder Futhark, drawn as SVG paths in a 10 × 16 box: they are a
 * drawing, not text (a runic font is missing on many phones, and a screen reader would
 * read the characters). The seal of the mage's tower (Tower.jsx) carves them in a circle.
 */
export const RUNE_GLYPHS = [
	{ name: 'Fehu', path: 'M3 0V16M3 5L9 1M3 9L9 5' },
	{ name: 'Uruz', path: 'M2 16V0L8 5V16' },
	{ name: 'Thurisaz', path: 'M3 0V16M3 4L8 8L3 12' },
	{ name: 'Ansuz', path: 'M3 0V16M3 1L8 5M3 6L8 10' },
	{ name: 'Raidho', path: 'M2 16V0H5L8 4L5 8H2M5 8L8 16' },
	{ name: 'Kaunan', path: 'M8 2L2 8L8 14' },
	{ name: 'Gebo', path: 'M1 1L9 15M9 1L1 15' },
	{ name: 'Wunjo', path: 'M3 16V0L8 4L3 8' },
	{ name: 'Algiz', path: 'M5 16V0M5 7L1 2M5 7L9 2' },
	{ name: 'Sowilo', path: 'M7 0L2 6L8 10L3 16' },
	{ name: 'Tiwaz', path: 'M5 16V0M1 5L5 0L9 5' },
	{ name: 'Othala', path: 'M1 16L8 6L5 1L2 6L9 16' },
]
