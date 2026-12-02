/**
 * Where each chapter sits on the adventure map (public/map/carte-encre.webp, 1680 x 944).
 * Source of truth for the map's look: docs/design.md, "Carte et voyage".
 *
 * - point: the place's light, in image pixels (also the ends of the ink paths)
 * - hotspot: the clickable area over the drawing, in % of the map
 * - pathFromPrevious: the road from the previous chapter, an SVG path in image pixels
 */
export const MAP_SIZE = { width: 1680, height: 944 }

/** Position of a map point, in % of the map (the map keeps the image's proportions) */
export function placeStyle({ x, y }) {
	return { left: `${(x / MAP_SIZE.width) * 100}%`, top: `${(y / MAP_SIZE.height) * 100}%` }
}

export const MAP_PLACES = {
	accueil: {
		point: { x: 422, y: 240 },
		hotspot: { left: 18, top: 12, width: 13, height: 20 },
		pathFromPrevious: null,
	},
	profil: {
		point: { x: 834, y: 240 },
		hotspot: { left: 43, top: 11, width: 14, height: 20 },
		// Under the mountains, along the edge of the forest
		pathFromPrevious:
			'M422 250 C 450 290, 500 305, 545 292 S 630 318, 680 305 S 780 300, 832 252',
	},
	competences: {
		point: { x: 1326, y: 240 },
		hotspot: { left: 72, top: 10, width: 14, height: 21 },
		// Around the great forest, up to the foot of the tower
		pathFromPrevious:
			'M840 252 C 880 300, 950 330, 1010 310 S 1110 270, 1160 295 S 1270 300, 1322 250',
	},
	projets: {
		point: { x: 694, y: 456 },
		hotspot: { left: 34, top: 37, width: 15, height: 18 },
		// Down from the tower, by the north shore of the lake, across the pass
		pathFromPrevious:
			'M1322 256 C 1300 320, 1230 350, 1170 345 S 1060 330, 1010 365 S 900 370, 860 400 S 760 420, 700 452',
	},
	faq: {
		point: { x: 1306, y: 452 },
		hotspot: { left: 71, top: 34, width: 15, height: 19 },
		// South of the lake, then up the river
		pathFromPrevious:
			'M702 462 C 760 520, 850 560, 930 545 S 1050 590, 1110 560 S 1230 520, 1300 462',
	},
	contact: {
		point: { x: 1060, y: 732 },
		hotspot: { left: 56, top: 66, width: 15, height: 17 },
		// Down the valley to the coast
		pathFromPrevious:
			'M1300 468 C 1320 540, 1270 590, 1220 610 S 1150 650, 1130 690 S 1090 720, 1062 728',
	},
}
