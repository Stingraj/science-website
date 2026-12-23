import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/stix-two-text/wght-italic.css'
import '@fontsource-variable/stix-two-text/index.css'
import './styles/app.css'
import './styles/site.css'
import './styles/film.css'
import { App } from './app'
createRoot(document.getElementById('root')!).render(<App />)
