import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router'
import '@fontsource-variable/inter'

// De volgorde telt: tokens.css verklaart de @layer-volgorde, dus die komt eerst.
import './styles/tokens.css'
import './styles/reset.css'
import './styles/global.css'
import './styles/accents.css'
import './styles/controls.css'
import './styles/chips.css'
import App from './App.jsx'
import './presentatie/requirements.css'
import './styles/responsive.css'
import './styles/motion.css'

// GitHub Pages serves static files. Hash routes keep screen links and refreshes working there.
const Router = import.meta.env.MODE === 'pages' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* React Router moet de nieuwe route binnen de native opname laten renderen. */}
    <Router useTransitions={false}>
      <App />
    </Router>
  </StrictMode>,
)
