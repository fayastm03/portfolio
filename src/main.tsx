import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/poppins/latin-300.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-700.css'
import './styles.css'
import { SiteNavigation } from './components/SiteNavigation'
import { Hero } from './sections/Hero'
import { Work } from './sections/Work'
import { Background } from './sections/Background'
import { Contact } from './sections/Contact'

function App() {
  return <>
    <a className="skip-link" href="#work">Skip to selected work</a>
    <SiteNavigation /><Hero /><main><Work /><Background /></main><Contact />
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
