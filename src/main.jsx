import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import App from './App'
import Login from './components/AuthLogin'
import Signup from './components/AuthSignup'
import Dashboard from './components/Dashboard'
import Tickets from './components/Tickets'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App/>} />
        <Route path="/auth/login" element={<Login/>} />
        <Route path="/auth/signup" element={<Signup/>} />
        <Route path="/dashboard" element={<Protected><Dashboard/></Protected>} />
        <Route path="/tickets" element={<Protected><Tickets/></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)

function Protected({ children }) {
  const token = localStorage.getItem('ticketapp_session')
  if (!token) return <Navigate to="/auth/login" replace />
  return children
}
