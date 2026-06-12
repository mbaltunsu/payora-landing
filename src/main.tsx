import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactLenis } from 'lenis/react'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/onest/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import 'lenis/dist/lenis.css'
import './styles/index.css'
import { LocaleProvider } from './i18n'
import App from './App'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
// QA escape hatch: ?nolenis disables smooth scroll for deterministic screenshots
const noLenis = new URLSearchParams(window.location.search).has('nolenis')

const app = (
  <MotionConfig reducedMotion="user">
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </MotionConfig>
)

const tree = reducedMotion || noLenis ? (
  app
) : (
  <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
    {app}
  </ReactLenis>
)

createRoot(document.getElementById('root')!).render(<StrictMode>{tree}</StrictMode>)
