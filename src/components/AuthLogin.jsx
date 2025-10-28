import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState(null)
  const [toast,setToast] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    // simple validation
    if(!email || !password){ setError('Email and password are required'); return }
    // mock auth: accept any email/password and store token
    try{
      const token = btoa(email + ':' + Date.now())
      localStorage.setItem('ticketapp_session', token)
      // create example user tickets on first login
      if(!localStorage.getItem('ticketapp_tickets')){
        const sample = [
          {id:1,title:'Sample ticket',description:'This is a sample',status:'open',priority:'low',createdAt:Date.now()}
        ]
        localStorage.setItem('ticketapp_tickets', JSON.stringify(sample))
      }
      setToast('Signed in')
      setTimeout(()=>navigate('/dashboard'),600)
    }catch(err){
      setError('Failed to sign in — please try again.')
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
          <div className="auth-card" role="main" aria-labelledby="login-heading">
            <h2 id="login-heading">Login</h2>
            <p style={{color:'var(--muted)'}}>Access your account to manage tickets.</p>

            <form className="form" onSubmit={handleSubmit} aria-describedby="login-desc">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input 
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={e=>setEmail(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="password">Password</label>
                <input 
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={e=>setPassword(e.target.value)} />
              </div>
              {error && <div className="error" role="alert">{error}</div>}
              <div style={{marginTop:12,display:'flex',alignItems:'center'}}>
                <button className="btn" type="submit">Login</button>
                <Link to="/auth/signup" style={{marginLeft:12}}>Signup</Link>
              </div>
            </form>
          </div>
        </div>

        <img src="/assets/circle.svg" alt="decorative circle" className="decorative-circle"/>
        <div className="hero-wave"><img src="/assets/wave.svg" alt="wave"/></div>
      </main>

      <footer className="site-footer">
        <div className="container">© TicketApp - Example implementation</div>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}
