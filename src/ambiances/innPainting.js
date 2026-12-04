/**
 * The inn's painting (#92, docs/design.md "Ambiances", "L'auberge"): the bard's corner and
 * the window on the road to the home village.
 *
 * Everything is placed in % of the painting (x of its width, y of its height): inside a box
 * with the painting's proportions (painting.module.css), a flame stays on its painted
 * candle whatever the screen.
 */
export const INN_PAINTING = {
	image: '/ambiances/inn/tavern.webp',
	size: { width: 1672, height: 941 },
	/** The lute, cut out of the painting: the painting itself has none under it (#77) */
	lute: {
		image: '/ambiances/inn/lute.webp',
		// The cut-out, with its shadow on the wall: where it is drawn
		layer: { left: 51.435, top: 43.039, width: 16.208, height: 41.233 },
		// The lute itself, without its shadow: where it can be clicked
		hotspot: { left: 53.2, top: 46.2, width: 12.6, height: 34.9 },
	},
	/**
	 * The painted flames. size: the glow's width, in % of the painting's width ·
	 * isNearPointer: the candle on the table, which feels the pointer (the inn's candle
	 * since v0.2)
	 */
	flames: [
		{ id: 'lantern', x: 44.44, y: 30.82, size: 14 },
		{ id: 'shelf-small', x: 51.44, y: 29.54, size: 8 },
		{ id: 'shelf-tall', x: 53.59, y: 26.04, size: 8 },
		{ id: 'sill-left', x: 74.52, y: 51.54, size: 9 },
		{ id: 'sill-tall', x: 76.44, y: 47.82, size: 9 },
		{ id: 'sill-small', x: 79.43, y: 54.73, size: 8 },
		{ id: 'table', x: 96.41, y: 65.89, size: 12, isNearPointer: true },
	],
	moon: { x: 90.67, y: 26.04 },
	/** The window panes, where the stars are */
	sky: { left: 76, top: 10, right: 98, bottom: 35 },
	/** The lit windows of the village, far away on the road */
	village: [
		{ x: 86.12, y: 41.23 },
		{ x: 87.2, y: 40.81 },
		{ x: 88.04, y: 41.66 },
		{ x: 89.05, y: 40.6 },
		{ x: 89.89, y: 41.45 },
		{ x: 90.91, y: 41.02 },
		{ x: 91.93, y: 41.76 },
	],
	/** Where the dust rises in the candlelight */
	dust: { left: 40, top: 26, right: 84, bottom: 64 },
}
