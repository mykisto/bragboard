import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles-entry.css' // SPIKE: DS atomic CSS + layer order (astryx > app-reset)
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
