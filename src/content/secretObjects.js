/**
 * The three secret objects of the adventure (docs/design.md, "Objets secrets").
 * Each one says something about Rémy, hides in one place, and is won by a mini-game
 * (#58, #59, #60).
 *
 * - hiddenIn: the chapter (section id) whose decor hides it, or 'map' for the adventure map
 * - label: the accessible name of its button, while hidden
 * - spot: where it sits in its hiding place, in % (x, y) of the chapter; on the map, the
 *   spot depends on the drawing (MAP_LAYOUTS[…].secretSpots in src/content/mapPlaces.js); the
 *   lute and the cube are painted in their decor (innPainting.js, towerPainting.js)
 * - image: its picture in public/secrets/ (the mushroom of the collection is the brown cep)
 * - drawing: when its hiding place draws it in another style, its picture there (the
 *   mushroom on the map is drawn in the map's ink, #77)
 */
export const SECRET_OBJECTS = [
	{
		id: 'luth',
		name: 'Le luth',
		label: 'Un luth, posé contre le mur',
		hiddenIn: 'accueil',
		spot: { x: 70, y: 72 },
		image: 'luth',
	},
	{
		id: 'champignon',
		name: 'Le champignon',
		label: 'Un champignon, au pied des sapins',
		hiddenIn: 'map',
		image: 'champignon-brun',
		drawing: 'champignon-encre',
	},
	{
		id: 'cube',
		name: 'Le cube-casse-tête',
		label: 'Un cube étrange, couvert de rouages',
		hiddenIn: 'competences',
		image: 'cube',
	},
]

/** The object ids, in the order of the list: a stable reference */
export const SECRET_OBJECT_IDS = SECRET_OBJECTS.map((object) => object.id)
