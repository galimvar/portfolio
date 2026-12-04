/**
 * The home village's painting (#16, docs/design.md "Ambiances", "Le village natal"): a village
 * of the bocage of northern Loire-Atlantique, at the end of the afternoon.
 *
 * In % of the painting, like the inn (innPainting.js), except the branches: they come from
 * the edges of the screen, not from the painting.
 */
export const VILLAGE_PAINTING = {
	image: '/ambiances/village/village.webp',
	size: { width: 1672, height: 941 },
	/** The low sun, behind the trees on the horizon */
	sun: { x: 41.3, y: 53.1 },
	/** Where soft clouds drift: the open sky, on the left and in the middle */
	sky: { left: 0, top: 6, right: 70, bottom: 38 },
	/** Where the pollen floats in the golden light: the meadow */
	meadow: { left: 8, top: 64, right: 78, bottom: 92 },
	/**
	 * The oak branches, hanging from the top corners of the screen. The right one is the
	 * same drawing, turned over
	 */
	branch: { image: '/ambiances/village/branch.webp', width: 864, height: 672 },
	leaves: [1, 2, 3, 4, 5].map((index) => `/ambiances/village/leaf-${index}.webp`),
}
