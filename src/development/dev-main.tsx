import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Light } from '../lib/Light.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Light />
  </StrictMode>,
)
