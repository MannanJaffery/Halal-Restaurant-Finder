import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'leaflet/dist/leaflet.css'
import './index.css'
import App from './App.jsx'
import { RestaurantsProvider } from './contexts/RestaurantsContext'
import { DarkModeProvider } from './contexts/DarkModeContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DarkModeProvider>
      <RestaurantsProvider>
        <App />
      </RestaurantsProvider>
    </DarkModeProvider>
  </StrictMode>,
)
