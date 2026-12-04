/**
 * The mage's tower painting (#14, docs/design.md "Ambiances", "La tour du mage"): the
 * mage's study at the top of the tower, at dusk.
 *
 * Everything is placed in % of the painting (x of its width, y of its height), like the inn
 * (innPainting.js): a glow stays on its painted candle whatever the screen.
 */
export const TOWER_PAINTING = {
	image: '/ambiances/tower/tower.webp',
	size: { width: 1672, height: 941 },
	/** On a phone, the painting shows its right edge: the window, its seal and the cube */
	phoneFocusX: 1,
	/** The puzzle cube, cut out of the painting: the painting itself has none under it (#77) */
	cube: {
		image: '/ambiances/tower/cube.webp',
		// The cut-out, with its shadow on the sill: where it is drawn
		layer: { left: 87.44, top: 54.623, width: 8.014, height: 12.009 },
		// The cube itself, without its shadow: where it can be clicked
		hotspot: { left: 89.2, top: 55.8, width: 5.9, height: 9.3 },
	},
	/** The painted flames · size: the glow's width, in % of the painting's width */
	flames: [
		{ id: 'holder', x: 70.45, y: 29.22, size: 8 },
		{ id: 'lectern-right', x: 73.44, y: 36.13, size: 7 },
		{ id: 'lectern-small', x: 62.08, y: 44.42, size: 5 },
		{ id: 'sill', x: 96.95, y: 56.11, size: 7 },
		// The lantern of the shelf, with its pixel-art alien
		{ id: 'lantern', x: 10.94, y: 71, size: 9 },
	],
	/** The open grimoire on the lectern, its pages glowing with diagrams of nodes */
	grimoire: { x: 64.6, y: 54.2 },
	/** The coffee mug, steaming next to the quill */
	mug: { x: 74.16, y: 54.7 },
	/** The coding symbols on the grimoires of the shelf: { }, </> and a tree of nodes */
	symbols: [
		{ id: 'braces', x: 5.86, y: 13.28 },
		{ id: 'brackets', x: 5.98, y: 31.35 },
		{ id: 'tree', x: 7.06, y: 51 },
	],
	/**
	 * The rune seal, on the window: its centre and its width, in % of the painting's width.
	 * On the right pane, so that it stays in the margin beside the skills' cards on a wide
	 * screen
	 */
	seal: { x: 92.4, y: 26.6, size: 12 },
	/** Where the magic dust floats: the candlelight and the window */
	dust: { left: 55, top: 25, right: 98, bottom: 70 },
}
