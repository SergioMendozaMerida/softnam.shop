import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Catalogo from './pages/catalogo.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Catalogo />
  </StrictMode>,
)
