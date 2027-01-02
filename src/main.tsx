import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { preloadRoute } from './routes'
import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-500.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow/latin-700.css'
import '@fontsource/barlow-semi-condensed/latin-600.css'
import '@fontsource/barlow-semi-condensed/latin-700.css'
import './index.css'

const start = () => createRoot(document.getElementById("root")!).render(<App />);
preloadRoute(window.location.pathname).then(start, start);
