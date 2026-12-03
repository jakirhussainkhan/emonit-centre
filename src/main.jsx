import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { assertDataIntegrity } from './lib/validateData'
import './styles/index.css'

if (import.meta.env.DEV) {
  assertDataIntegrity()
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
