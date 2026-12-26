import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/anek-latin/standard.css'
import '@fontsource-variable/anek-kannada/wght.css'
import './index.css'
import App from './App.tsx'
import { content } from './content.ts'

const root = document.getElementById('root')!
const lang = location.pathname.startsWith('/kn') ? 'kn' : 'en'
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs); the dev server starts empty.
if (root.firstElementChild) {
  // While the splash screen (index.html) draws the logo, hold back so it stays smooth; its shine ends just before it lifts.
  // Skipping it, or not showing it at all, starts the page at once.
  const start = () => hydrateRoot(root, app)
  const shine = document.querySelector('#splash .shine i')?.getAnimations()[0]
  if (shine) shine.finished.then(start, start)
  else start()
} else {
  document.documentElement.lang = lang === 'kn' ? 'kn' : 'en-IN'
  document.title = content[lang].meta.title
  createRoot(root).render(app)
}
