import { render } from '@testing-library/react'
import { StrictMode } from 'react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { ModeProvider } from '../mode/ModeContext'

/**
 * Renders the whole app at a given URL, with every provider it needs.
 * Inside <StrictMode>, like main.jsx: in development React runs each effect twice
 * (mount, cleanup, mount again), and a bug that only shows up then must show up here too.
 */
export function renderApp(url = '/') {
	return render(
		<StrictMode>
			<MemoryRouter initialEntries={[url]}>
				<ModeProvider>
					<App />
				</ModeProvider>
			</MemoryRouter>
		</StrictMode>,
	)
}
