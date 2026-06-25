import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom" // Router kutubxonalari
import './App.css'
import App from './App.jsx'
import FacebookLogin from './FacebookLogin.jsx' // Import yo'li to'g'irlandi

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Bosh sahifa - Instagram Clone */}
        <Route path="/" element={<App />} />
        
        {/* Facebook Login sahifasi */}
        <Route path="/facebook-login" element={<FacebookLogin />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)