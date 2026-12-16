import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import { LangProvider } from './i18n.jsx'
import App from './App.jsx'
import './styles.css'

// Vercel (or any normal host) uses real URLs; the embedded preview build (VITE_EMBED=1) keeps routes in memory.
const Router = import.meta.env.VITE_EMBED ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <LangProvider><App /></LangProvider>
    </Router>
  </React.StrictMode>,
)
