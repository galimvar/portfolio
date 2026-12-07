/**
 * The guild's painting (#15, docs/design.md "Ambiances", "La guilde"): the quest wall of the
 * adventurers' guild, at night. The projects' cards, parchments, seem pinned on its board.
 *
 * Everything is placed in % of the painting (x of its width, y of its height), like the inn
 * (innPainting.js): a glow stays on its painted flame whatever the screen.
 */
export const GUILD_PAINTING = {
	image: '/ambiances/guild/guild.webp',
	size: { width: 1672, height: 941 },
	/** On a phone, the painting shows its right edge: a torch and the bug bounty */
	phoneFocusX: 1,
	/**
	 * The two wall torches, on the edges, beside the projects' cards · x, y: the middle of
	 * the flame · size: the glow's width, in % of the painting's width
	 */
	torches: [
		{ id: 'left', x: 11.36, y: 22.85, size: 11 },
		{ id: 'right', x: 87.8, y: 24.97, size: 11 },
	],
}
