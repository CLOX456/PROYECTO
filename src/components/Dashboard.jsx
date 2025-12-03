import React, { useState } from 'react'
import Sidebar from './Sidebar'

export default function Dashboard(){
  const [sidebarOpen, setSidebarOpen] = useState(true) // Open by default on desktop
  const token = require('../lib/auth').default.getToken()
  
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f8fb' }}>
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main content */}
      <div style={{ flex: 1, padding: 40, overflow: 'auto' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
            <h1>Dashboard</h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                display: 'none',
                background: '#2563eb',
                color: '#fff',
                border: 'none',
                padding: '8px 16px',
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: 14,
              }}
              className="mobile-menu-btn"
            >
              ☰
            </button>
          </div>

          <div style={{ background: '#fff', padding: 24, borderRadius: 10, boxShadow: '0 6px 20px rgba(16,24,40,0.06)' }}>
            <p className="muted">Bienvenido. Esta es una página de ejemplo tras el login.</p>
            <p style={{ marginTop: 12 }}>
              Token: <code style={{ background: '#f3f4f6', padding: 6, borderRadius: 6 }}>{token || 'No token'}</code>
            </p>
          </div>

          <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 24 }}>
            <div style={{ background: '#fff', padding: 20, borderRadius: 10, boxShadow: '0 6px 20px rgba(16,24,40,0.06)' }}>
              <h3>Actividad reciente</h3>
              <p className="muted">Sin actividad por ahora.</p>
            </div>
            <div style={{ background: '#fff', padding: 20, borderRadius: 10, boxShadow: '0 6px 20px rgba(16,24,40,0.06)' }}>
              <h3>Estadísticas</h3>
              <p className="muted">Datos no disponibles.</p>
            </div>
            <div style={{ background: '#fff', padding: 20, borderRadius: 10, boxShadow: '0 6px 20px rgba(16,24,40,0.06)' }}>
              <h3>Alertas</h3>
              <p className="muted">Sin alertas activas.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: inline-block !important;
          }
        }
      `}</style>
    </div>
  )
}
