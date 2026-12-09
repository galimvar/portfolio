import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { paintingToPreload, preloadPainting } from './ambiances/preload'
import { ModeProvider } from './mode/ModeContext.jsx'
import { loadSavedMode } from './mode/modeStorage'
import { MODES } from './mode/modes'
import './index.css'

// Before React draws anything: the painting of the decor the visitor is about to see (#103)
preloadPainting(
	paintingToPreload({
		isAdventure: loadSavedMode() === MODES.ADVENTURE,
		pathname: window.location.pathname,
		hash: window.location.hash,
	}),
)

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<BrowserRouter>
			<ModeProvider>
				<App />
			</ModeProvider>
		</BrowserRouter>
	</StrictMode>,
)
