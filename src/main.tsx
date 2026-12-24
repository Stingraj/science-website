import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/stix-two-text/wght-italic.css'
import '@fontsource-variable/stix-two-text/index.css'
import './styles/app.css'
import './styles/site.css'
import './styles/film.css'
import { App } from './app'
/* After an update the files of the version in an open tab are gone from the server. Load the page again, but not over and over. */
addEventListener('vite:preloadError', ev => { if (document.querySelector('.film[data-open]')) return /* a running film says itself what is missing, and offers a way on */; try { const last = +(sessionStorage.getItem('science.reload') ?? 0); if (Date.now() - last < 20_000 || !navigator.onLine) return; sessionStorage.setItem('science.reload', String(Date.now())) } catch { return /* without a memory it could reload for ever */ } ev.preventDefault(); location.reload() })
createRoot(document.getElementById('root')!).render(<App />)
