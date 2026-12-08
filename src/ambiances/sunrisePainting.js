/**
 * The village gate paintings (#17, docs/design.md "Ambiances", "La porte du village"): the
 * same scene twice, at night and at dawn, seen from behind the open gate of the village.
 * The two paintings match to the pixel: the night one fades out over the dawn one.
 *
 * Everything is placed in % of the painting (x of its width, y of its height), like the inn
 * (innPainting.js): a glow stays on its painted flame whatever the screen.
 */
export const SUNRISE_PAINTING = {
	night: '/ambiances/sunrise/night.webp',
	dawn: '/ambiances/sunrise/dawn.webp',
	size: { width: 1672, height: 941 },
	/** On a phone, the painting shows its middle right: the rising sun and the path */
	phoneFocusX: 0.7,
	/** The lanterns of the gate, lit at night only */
	lanterns: [
		{ id: 'left', x: 9.75, y: 27.3, size: 9 },
		{ id: 'right', x: 90.1, y: 27.3, size: 9 },
	],
	/** Where the sun rises, on the horizon */
	sun: { x: 62.2, y: 54.9 },
	/** The night sky, between the pillars of the gate, where stars twinkle */
	sky: { left: 8, top: 4, right: 90, bottom: 46 },
	/** The meadows, where the morning mist lies */
	meadows: { left: 5, top: 56, width: 90, height: 18 },
}
