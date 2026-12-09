/**
 * The mushroom's mini-game, "La devinette du cueilleur" (#59, maquette L2): a riddle in
 * verse, four mushrooms, only one ends up in Rémy's basket.
 */

/** The four mushrooms, in the order they are shown; image: its picture in public/secrets/ */
export const MUSHROOMS = [
	{ id: 'rouge', name: 'Chapeau rouge à points blancs', image: 'champignon-rouge' },
	{ id: 'brun', name: 'Chapeau brun, pied épais', image: 'champignon-brun' },
	{ id: 'blanc', name: 'Chapeau blanc, anneau sur le pied', image: 'champignon-blanc' },
	{ id: 'jaune', name: 'Chapeau jaune en entonnoir', image: 'champignon-jaune' },
]

/** The answer: the cep, the mushroom of the collection */
export const RIGHT_MUSHROOM = 'brun'

export const MUSHROOM_TEXTS = {
	title: 'La devinette du cueilleur',
	// In verse: one "\n" per line break
	riddle: 'Quatre enfants de la terre sommeillent dans les bois,\nMais un seul détient le secret que tu cherches ici.\nLe premier porte un manteau rouge,\nParsemé de perles blanches sous la pluie.\nLe second cache sous son chapeau sombre,\nUn pied trapu, robuste et bien ancré.\nLe troisième porte un anneau d’ivoire,\nComme un noble paré pour le soir.\nLe dernier, d’or et de lumière,\nCreuse un entonnoir dans la terre.\nNe te fie ni aux couleurs ni aux parures,\nCherche celui dont le pied brave les morsures.\nCar sous le chapeau le plus modeste,\nSe cache le gardien de ce qui reste.',
	question: 'Lequel Rémy met-il dans son panier ?',
	// What Galimvar says when the visitor picks a wrong one
	comments: {
		rouge: 'Si j’étais toi, je me méfierais des tue-mouches : au mieux tu fais des rêves étranges, au pire j’espère que t’as une pelle, du papier, et un coin discret en forêt.',
		blanc: 'Comme on dit, tous les champignons sont comestibles… celui-là, il ne l’est qu’une fois par contre.',
		jaune: 'Une girolle ! Délicieuse, je te l’accorde… mais c’est pas celui que Rémy cherche.',
	},
	// After 2 failures, then after 4 (see getHint): the gentlest first
	hints: [
		'Qu’importe la couleur ou l’apparence,\nC’est parfois la robustesse qui fait la différence.\nCherche celui qui semble le mieux enraciné,\nCelui dont le pied ne saurait plier.',
		'Délaisse le rouge et ses perles blanches,\nL’anneau d’ivoire et la trompette dorée.\nCherche le chapeau brun, porté par un pilier,\nDont le pied épais semble taillé dans le roc.',
	],
	victory: {
		text: 'Toi, t’as le nez fin, une vraie truffe des bois ! Avec ça, c’est sûr que la poêlée de ce soir sera somptueuse !',
		expression: 'clin-oeil',
	},
	help: 'Une énigme, quatre réponses. Choisir une réponse fausse ne coûte rien : on réessaie.',
}
