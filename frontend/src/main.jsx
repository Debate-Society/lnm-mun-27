import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const fontTrials = new Map([
  ['spectral', ['Spectral', 'Source Sans 3']],
  ['baskervville', ['Baskervville', 'DM Sans']],
  ['playfair', ['Playfair Display', 'Work Sans']],
  ['dm-serif', ['DM Serif Display', 'DM Sans']],
  ['fraunces', ['Fraunces', 'Manrope']],
])
const trial = fontTrials.get(new URLSearchParams(location.search).get('fonts'))
if (trial) {
  const [display, body] = trial
  const stylesheet = document.createElement('link')
  stylesheet.rel = 'stylesheet'
  const family = name => name.replaceAll(' ', '+')
  stylesheet.href = `https://fonts.googleapis.com/css2?family=${family(display)}:ital@0;1&family=${family(body)}:wght@400;600;700&display=swap`
  document.head.append(stylesheet)
  document.documentElement.style.setProperty('--font-display', `"${display}", Georgia, serif`)
  document.documentElement.style.setProperty('--font-body', `"${body}", system-ui, sans-serif`)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
