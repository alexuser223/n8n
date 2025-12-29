import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <header className="sticky top-0 z-50 backdrop-blur bg-slate-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">
            ⚡ n8n Automations
          </h1>

          <nav className="hidden md:flex gap-8 text-sm text-gray-300">
            <a className="hover:text-white" href="#">Solutions</a>
            <a className="hover:text-white" href="#">Workflows</a>
            <a className="hover:text-white" href="#">How it Works</a>
            <a className="hover:text-white" href="#">Pricing</a>
          </nav>

          <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 font-semibold text-white">
            Book Free Call
          </button>
        </div>
      </header>
    <App />
  </StrictMode>,
)
