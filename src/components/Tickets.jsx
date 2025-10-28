import React, {useState, useEffect} from 'react'

function loadTickets(){
  try{const raw = localStorage.getItem('ticketapp_tickets'); return raw?JSON.parse(raw):[]}catch(e){return[]}
}

export default function Tickets(){
  const [tickets,setTickets] = useState([])
  const [editing,setEditing] = useState(null)
  const [form,setForm] = useState({title:'',description:'',status:'open',priority:'low'})
  const [error,setError] = useState(null)
  const [toast,setToast] = useState(null)

  useEffect(()=>{ setTickets(loadTickets()) },[])

  function saveToStorage(list){ localStorage.setItem('ticketapp_tickets', JSON.stringify(list)) }

  function handleCreate(e){
    e.preventDefault()
    setError(null)
    if(!form.title) return setError('Title is required')
    if(!['open','in_progress','closed'].includes(form.status)) return setError('Invalid status')
    const newTicket = {...form,id:Date.now(),createdAt:Date.now()}
    const next = [newTicket,...tickets]
    setTickets(next)
    saveToStorage(next)
    setForm({title:'',description:'',status:'open',priority:'low'})
    setToast('Ticket created')
    setTimeout(()=>setToast(null),2000)
  }

  function startEdit(t){ setEditing(t); setForm({...t}) }
  function handleUpdate(e){
    e.preventDefault()
    if(!form.title) return setError('Title is required')
    const next = tickets.map(t=> t.id===form.id?{...t,...form}:t)
    setTickets(next); saveToStorage(next); setEditing(null); setToast('Ticket updated'); setTimeout(()=>setToast(null),2000)
  }
  function handleDelete(id){
    if(!confirm('Delete ticket?')) return
    const next = tickets.filter(t=>t.id!==id)
    setTickets(next); saveToStorage(next); setToast('Ticket deleted'); setTimeout(()=>setToast(null),2000)
  }

  return (
    <div className="container">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>Tickets</h2>
      </div>

      <div style={{marginTop:16}}>
        <form className="form" onSubmit={editing?handleUpdate:handleCreate}>
          <div className="field">
            <label>Title *</label>
            <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
            {!form.title && <div className="error">Title is required</div>}
          </div>
          <div className="field">
            <label>Description</label>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
          </div>
          <div className="field">
            <label>Status *</label>
            <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
              <option value="open">open</option>
              <option value="in_progress">in_progress</option>
              <option value="closed">closed</option>
            </select>
          </div>
          <div className="field">
            <label>Priority</label>
            <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </div>
          {error && <div className="error">{error}</div>}
          <div>
            <button className="btn" type="submit">{editing? 'Update' : 'Create'}</button>
            {editing && <button type="button" className="btn ghost" style={{marginLeft:12}} onClick={()=>{setEditing(null); setForm({title:'',description:'',status:'open',priority:'low'})}}>Cancel</button>}
          </div>
        </form>
      </div>

      <section style={{marginTop:24}}>
        <div className="tickets-grid">
          {tickets.map(t=> (
            <article key={t.id} className="ticket-card">
              <h3>{t.title}</h3>
              <div style={{marginBottom:8}}>
                <span className={`status ${t.status}`}>{t.status}</span>
              </div>
              <p style={{color:'#374151'}}>{t.description}</p>
              <div style={{marginTop:12,display:'flex',gap:8}}>
                <button className="btn" onClick={()=>startEdit(t)}>Edit</button>
                <button className="btn ghost" onClick={()=>handleDelete(t.id)}>Delete</button>
              </div>
            </article>
          ))}
          {tickets.length===0 && <div className="card">No tickets yet.</div>}
        </div>
      </section>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
