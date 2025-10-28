import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Signup(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState(null)
  const [toast,setToast] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    if(!email || !password){ setError('Email and password are required'); return }
    try{
      // store dummy account in localStorage
      localStorage.setItem('ticketapp_user', JSON.stringify({email}))
      const token = btoa(email + ':' + Date.now())
      localStorage.setItem('ticketapp_session', token)
      setToast('Account created')
      setTimeout(()=>navigate('/dashboard'),600)
    }catch(err){
      setError('Failed to create account — please try again.')
    }
  }

  return (
    <div className="auth-page">
      <header className="auth-header site-header">
        <div className="container">
          <div className="brand">TicketApp</div>
          <nav>
            <Link to="/auth/login" className="btn">Login</Link>
            <Link to="/auth/signup" className="btn ghost">Get Started</Link>
          </nav>
        </div>
      </header>

      <main className="auth-hero">
        <div className="container auth-card-wrap">
          <div className="auth-card" role="main" aria-labelledby="signup-heading">
            <h2 id="signup-heading">Create account</h2>
            <p style={{color:'var(--muted)'}}>Sign up to get started with TicketApp.</p>

            <form className="form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" value={email} onChange={e=>setEmail(e.target.value)} aria-label="email" />
              </div>
              <div className="field">
                <label htmlFor="password">Password</label>
                <input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} aria-label="password" />
              </div>
              {error && <div className="error" role="alert">{error}</div>}
              <div style={{marginTop:12}}>
                <button className="btn" type="submit">Create account</button>
                <Link to="/auth/login" style={{marginLeft:12}}>Login</Link>
              </div>
            </form>
          </div>
        </div>

        <img src="/assets/circle.svg" alt="decorative circle" className="decorative-circle"/>
        <div className="hero-wave"><img src="/assets/wave.svg" alt="wave"/></div>
      </main>

      <footer className="site-footer">
        <div className="container">© TicketApp — Example implementation</div>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}
