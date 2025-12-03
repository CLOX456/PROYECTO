import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

export function RequireAuth({ children }) {
  const { logged } = useAuth()
  return logged ? children : <Navigate to="/" replace />
}
