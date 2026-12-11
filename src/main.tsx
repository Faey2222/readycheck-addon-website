import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { site } from './config'
import App from './App'
import './styles/fonts.css'
import './styles/main.css'

document.documentElement.dataset.headline = site.headlineFont

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
