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
if (root.firstElementChild) hydrateRoot(root, app)
else {
  document.documentElement.lang = lang === 'kn' ? 'kn' : 'en-IN'
  document.title = content[lang].meta.title
  createRoot(root).render(app)
}
