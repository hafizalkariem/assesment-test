import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ComboBox from './ComboBox.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ComboBox />
  </StrictMode>,
)
