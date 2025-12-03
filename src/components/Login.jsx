import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function validateEmail(value){
  return /\S+@\S+\.\S+/.test(value)
}

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const navigate = useNavigate()
  const { login, loading } = useAuth()

  async function handleSubmit(e){
    e.preventDefault()
    setAuthError('')
    const nextErrors = {}
    if(!validateEmail(email)) nextErrors.email = 'Introduce un email válido'
    if(password.length < 6) nextErrors.password = 'La contraseña debe tener al menos 6 caracteres'
    setErrors(nextErrors)
    if(Object.keys(nextErrors).length) return

    const result = await login(email, password, process.env.REACT_APP_API_URL)
    if(result.ok){
      navigate('/dashboard')
    } else {
      setAuthError(result.message || 'Login failed')
    }
  }  return (
    <div className="login-wrap card">
      <h2 className="logo">Iniciar sesión</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div style={{marginBottom:12}}>
          <label className="form-label">Email</label>
          <input
            className={`form-input ${errors.email ? 'error' : ''}`}
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <div className="error-text">{errors.email}</div>}
        </div>
        <div style={{marginBottom:12}}>
          <label className="form-label">Password</label>
          <input
            className={`form-input ${errors.password ? 'error' : ''}`}
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
          />
          {errors.password && <div className="error-text">{errors.password}</div>}
        </div>

        {authError && <div className="error-text">{authError}</div>}

        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      <p className="muted" style={{marginTop:12, fontSize:13}}>Usuario demo: <b>admin@example.com</b> / <b>password</b></p>
    </div>
  )
}
