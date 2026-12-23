import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/stix-two-text/wght-italic.css'
import '@fontsource-variable/stix-two-text/index.css'
import 'katex/dist/katex.min.css'
import './styles/app.css'
import './styles/site.css'
import { App } from './app'
createRoot(document.getElementById('root')!).render(<App />)
