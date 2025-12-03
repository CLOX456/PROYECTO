import React, { createContext, useState, useEffect, useCallback } from 'react'
import auth from '../lib/auth'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [logged, setLogged] = useState(auth.isLogged())
  const [loading, setLoading] = useState(false)

  // Sync token state on mount and when storage changes
  useEffect(() => {
    const handleStorageChange = () => {
      setLogged(auth.isLogged())
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const login = useCallback(async (email, password, apiUrl = null) => {
    setLoading(true)
    try {
      const axios = (await import('axios')).default
      if (apiUrl) {
        const res = await axios.post(`${apiUrl}/login`, { email, password })
        if (res?.data?.ok && res?.data?.token) {
          auth.setToken(res.data.token)
          setLogged(true)
          return { ok: true }
        }
        return { ok: false, message: res?.data?.message || 'Login failed' }
      }
      // Demo: simple check
      if (email === 'admin@example.com' && password === 'password') {
        auth.setToken('demo-token-123456')
        setLogged(true)
        return { ok: true }
      }
      return { ok: false, message: 'Invalid credentials' }
    } catch (err) {
      return { ok: false, message: err?.response?.data?.message || 'Connection error' }
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    auth.setToken(null)
    setLogged(false)
  }, [])

  return (
    <AuthContext.Provider value={{ logged, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
