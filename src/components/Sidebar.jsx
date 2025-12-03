import React from 'react'
import { Link } from 'react-router-dom'
import { XMarkIcon, HomeIcon, UsersIcon, CogIcon, DocumentTextIcon } from '@heroicons/react/24/solid'

export default function Sidebar({ isOpen, onClose }) {
  const menuItems = [
    { label: 'Home', icon: HomeIcon, path: '/dashboard' },
    { label: 'Users', icon: UsersIcon, path: '/dashboard/users' },
    { label: 'Settings', icon: CogIcon, path: '/dashboard/settings' },
    { label: 'Reports', icon: DocumentTextIcon, path: '/dashboard/reports' },
  ]

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 39,
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          position: isOpen ? 'fixed' : 'relative',
          top: 0,
          left: 0,
          width: 280,
          height: isOpen ? '100vh' : 'auto',
          background: '#ffffff',
          boxShadow: isOpen ? '0 10px 25px rgba(0,0,0,0.1)' : 'none',
          zIndex: 40,
          transition: 'all 0.3s ease',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          paddingTop: isOpen ? 60 : 0,
        }}
      >
        <div style={{ padding: 20 }}>
          {isOpen && (
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <XMarkIcon style={{ width: 24, height: 24 }} />
            </button>
          )}

          <h3 style={{ marginTop: 0, marginBottom: 24, fontSize: 14, textTransform: 'uppercase', color: '#6b7280' }}>
            Menu
          </h3>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                  borderRadius: 8,
                  textDecoration: 'none',
                  color: '#111',
                  transition: 'background 0.2s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => (e.target.style.background = '#f3f4f6')}
                onMouseLeave={(e) => (e.target.style.background = 'transparent')}
              >
                <item.icon style={{ width: 20, height: 20, color: '#2563eb' }} />
                <span style={{ fontSize: 14 }}>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  )
}
