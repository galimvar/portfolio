/**
 * The oracle's temple painting (#12, docs/design.md "Ambiances", "Le temple de l'oracle"):
 * an open-air temple on the edge of a cliff, at night, under the Milky Way.
 *
 * Everything is placed in % of the painting (x of its width, y of its height), like the inn
 * (innPainting.js): a glow stays on its painted flame whatever the screen.
 */
export const ORACLE_PAINTING = {
	image: '/ambiances/oracle/oracle.webp',
	size: { width: 1672, height: 941 },
	/** On a phone, the painting shows its right part: the temple, its tripod and its basin */
	phoneFocusX: 0.9,
	/** The stars of the constellation shaped like curly braces { } */
	constellation: [
		{ x: 55.86, y: 10.2 },
		{ x: 54.37, y: 11.69 },
		{ x: 54.07, y: 15.94 },
		{ x: 53.11, y: 17.64 },
		{ x: 54.07, y: 19.34 },
		{ x: 54.49, y: 23.91 },
		{ x: 55.92, y: 25.4 },
		{ x: 61.9, y: 11.69 },
		{ x: 63.22, y: 13.28 },
		{ x: 63.4, y: 16.9 },
		{ x: 64.41, y: 18.6 },
		{ x: 63.34, y: 20.09 },
		{ x: 62.8, y: 25.19 },
		{ x: 61.24, y: 26.57 },
	],
	/** The open sky, where stars twinkle */
	sky: { left: 0, top: 0, right: 66, bottom: 55 },
	/** The oracle's bronze tripod: its fire, and the incense smoke rising from it */
	tripod: { x: 82.18, y: 55.4 },
	/** The candles on the temple's steps · size: the glow's width, in % of the painting's width */
	candles: [
		{ id: 'left', x: 71.47, y: 64.8, size: 6 },
		{ id: 'right', x: 90.43, y: 65.2, size: 6 },
	],
	/** The basin of still water, reflecting the stars */
	basin: { x: 86.72, y: 80.77 },
	/** The sea of mist in the valley, below the cliff */
	valley: { left: -5, top: 66, width: 65, height: 34 },
}
