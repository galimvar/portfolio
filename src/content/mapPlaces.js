/**
 * The adventure map, in two drawings of the same land (docs/design.md, "Carte et voyage"):
 * - wide: public/map/carte-encre.webp, for computers and tablets lying flat
 * - tall: public/map/carte-verticale.webp, for phones (under 40rem, see useMapLayout)
 *
 * In each layout, every chapter has:
 * - point: the place's light, in image pixels (also the ends of the ink paths)
 * - hotspot: the clickable area over the drawing, in % of the map
 * - pathFromPrevious: the road from the previous chapter, an SVG path in image pixels
 *
 * secretSpots: where the secrets hidden on the map sit, in % (x, y) of the map, and the
 * chapter whose region hides them: under the fog until that chapter is discovered (#80).
 */
export const MAP_LAYOUTS = {
	wide: {
		image: '/map/carte-encre.webp',
		size: { width: 1680, height: 944 },
		secretSpots: {
			// At the edge of the great forest, on the home village's side: in its region (#77)
			champignon: { x: 61.5, y: 22.5, chapterId: 'profil' },
		},
		places: {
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
		},
	},
	tall: {
		image: '/map/carte-verticale.webp',
		size: { width: 1024, height: 1536 },
		secretSpots: {
			// At the top corner of the forest, on the home village's side, clear of its link
			champignon: { x: 63, y: 16, chapterId: 'profil' },
		},
		places: {
			accueil: {
				point: { x: 205, y: 350 },
				hotspot: { left: 10.5, top: 16.5, width: 21, height: 10.5 },
				pathFromPrevious: null,
			},
			profil: {
				point: { x: 512, y: 376 },
				hotspot: { left: 39, top: 16.5, width: 23, height: 12.5 },
				// Under the inn's sign, then east along the foot of the village
				pathFromPrevious: 'M205 358 C 250 420, 330 425, 370 398 S 450 380, 508 378',
			},
			competences: {
				point: { x: 846, y: 364 },
				hotspot: { left: 71, top: 11.5, width: 22, height: 16.5 },
				// Out of the village to the east, up to the foot of the tower
				pathFromPrevious: 'M516 382 C 590 430, 660 410, 700 385 S 790 340, 842 368',
			},
			projets: {
				point: { x: 318, y: 668 },
				hotspot: { left: 20, top: 35.5, width: 27, height: 13.5 },
				// Down from the tower, north of the lake, to the guild's sign
				pathFromPrevious:
					'M846 372 C 800 430, 730 470, 680 500 S 580 585, 500 605 S 380 635, 322 664',
			},
			faq: {
				point: { x: 788, y: 700 },
				hotspot: { left: 64.5, top: 38, width: 25, height: 14 },
				// South of the lake, then up to the temple
				pathFromPrevious:
					'M320 676 C 380 760, 470 800, 560 795 S 660 780, 700 750 S 760 715, 784 704',
			},
			contact: {
				point: { x: 665, y: 1048 },
				hotspot: { left: 53, top: 61, width: 24, height: 12.5 },
				// Down along the river to the village gate
				pathFromPrevious: 'M790 708 C 770 790, 720 840, 700 880 S 655 960, 664 1044',
			},
		},
	},
}

/** Position of a map point, in % of the map (the map keeps the image's proportions) */
export function placeStyle({ x, y }, size) {
	return { left: `${(x / size.width) * 100}%`, top: `${(y / size.height) * 100}%` }
}
