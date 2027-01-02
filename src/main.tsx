import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { preloadRoute } from './routes'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow/700.css'
import '@fontsource/barlow-semi-condensed/600.css'
import '@fontsource/barlow-semi-condensed/700.css'
import './index.css'

const start = () => createRoot(document.getElementById("root")!).render(<App />);
preloadRoute(window.location.pathname).then(start, start);
