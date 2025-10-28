import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function getStats(){
  try{
    const raw = localStorage.getItem('ticketapp_tickets')
    const tickets = raw ? JSON.parse(raw) : []
    const total = tickets.length
    const open = tickets.filter(t=>t.status==='open').length
    const resolved = tickets.filter(t=>t.status==='closed').length
    return {total,open,resolved}
  }catch(e){return {total:0,open:0,resolved:0}}
}

export default function Dashboard(){
  const navigate = useNavigate()
  const stats = getStats()

  function logout(){
    localStorage.removeItem('ticketapp_session')
    navigate('/auth/login')
  }

  return (
    <div className="container">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>Dashboard</h2>
        <div>
          <Link to="/tickets" className="btn">Manage Tickets</Link>
          <button onClick={logout} className="btn ghost" style={{marginLeft:12}}>Logout</button>
        </div>
      </div>

      <section style={{marginTop:20,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:16}}>
        <div className="card">Total tickets<br/><strong>{stats.total}</strong></div>
        <div className="card">Open tickets<br/><strong>{stats.open}</strong></div>
        <div className="card">Resolved tickets<br/><strong>{stats.resolved}</strong></div>
      </section>
    </div>
  )
}
