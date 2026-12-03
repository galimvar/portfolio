/**
 * A mini-game won at once, for the tests that follow the secret objects' journey (find, win,
 * celebrate) rather than the games themselves: vi.mock('./LuteGame', () => import(...)).
 */
export default function FakeGame({ onWin }) {
	return (
		<button type="button" onClick={onWin}>
			Gagner
		</button>
	)
}
