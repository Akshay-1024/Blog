import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render( // the ! is used to tell typescript that the element will be there
  <StrictMode>
    <App />
  </StrictMode>,
)
