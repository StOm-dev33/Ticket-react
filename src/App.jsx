import React from 'react'
import { Link } from 'react-router-dom'

export default function App(){
  return (
    <div className="site">
      <header className="site-header">
        <div className="container">
          <div className="brand">TicketApp</div>
          <nav>
            <Link to="/auth/login" className="btn">Login</Link>
            <Link to="/auth/signup" className="btn ghost">Get Started</Link>
          </nav>
        </div>
      </header>

      <main className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <h1>Manage tickets simply and beautifully</h1>
            <p>Track, update and resolve tickets with a consistent interface - built in React.</p>
            <div className="cta">
              <Link to="/auth/login" className="btn large">Login</Link>
              <Link to="/auth/signup" className="btn ghost large">Get Started</Link>
            </div>
          </div>
          <div className="hero-decor">
            <img src="/assets/circle.svg" alt="decorative circle" />
          </div>
        </div>
        <div className="hero-wave"><img src="/assets/wave.svg" alt="wave"/></div>
      </main>

      <section className="container features">
        <div className="card">Fast ticket CRUD</div>
        <div className="card">Protected routes & auth</div>
        <div className="card">Accessible & responsive</div>
      </section>

      <footer className="site-footer">
        <div className="container">© TicketApp - Example implementation</div>
      </footer>
    </div>
  )
}
