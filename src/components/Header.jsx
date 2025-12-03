import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserCircleIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'
import { useAuth } from '../context/AuthContext'

export default function Header(){
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { logged, logout } = useAuth()

  function handleLogout(){
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="card" style={{margin:'20px auto', maxWidth:980}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <Link to="/" style={{textDecoration:'none'}}>
          <div className="logo">MiApp</div>
        </Link>
        
        {/* Desktop nav */}
        <nav style={{display:'none'}} className="desktop-nav">
          <Link to="/" style={{marginRight:12}}>Inicio</Link>
          <Link to="/dashboard" style={{marginRight:12}}>Dashboard</Link>
          {logged ? (
            <span style={{display:'inline-flex',alignItems:'center',gap:8}}>
              <UserCircleIcon style={{width:20,height:20,color:'#2563eb'}} />
              <button className="btn" onClick={handleLogout}>Logout</button>
            </span>
          ) : null}
        </nav>

        {/* Mobile menu toggle */}
        <button onClick={()=>setMenuOpen(!menuOpen)} style={{background:'none',border:'none',cursor:'pointer'}}>
          {menuOpen ? (
            <XMarkIcon style={{width:24,height:24}} />
          ) : (
            <Bars3Icon style={{width:24,height:24}} />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav style={{marginTop:12,paddingTop:12,borderTop:'1px solid #e6e9ee',display:'flex',flexDirection:'column',gap:8}}>
          <Link to="/" onClick={()=>setMenuOpen(false)}>Inicio</Link>
          <Link to="/dashboard" onClick={()=>setMenuOpen(false)}>Dashboard</Link>
          {logged ? (
            <button className="btn" onClick={handleLogout} style={{textAlign:'left'}}>Logout</button>
          ) : null}
        </nav>
      )}
    </header>
  )
}
