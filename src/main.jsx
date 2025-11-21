import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import './bootstrap.min.css'
import ContextAPI from './Context/ContextAPI.jsx'

document.documentElement.setAttribute("data-bs-theme", "dark");
createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <ContextAPI>
      <BrowserRouter>
    <App />
    </BrowserRouter>
    </ContextAPI>
  </StrictMode>
)
