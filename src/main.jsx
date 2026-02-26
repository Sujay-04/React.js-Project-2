import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/Home'
import Section from './components/About'
import Services from './components/Services'

createRoot(document.getElementById('root')).render(
  <>
  <Home />
  <Section />
  <Services />
  </>
)
