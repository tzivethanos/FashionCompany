'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import GoldDivider from '@/components/ui/GoldDivider'

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Login failed')
        return
      }

      router.push('/admin')
    } catch {
      setError('Network error — please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0A0A0A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '380px',
          backgroundColor: '#FFFFFF',
          padding: '48px 40px',
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '28px',
              fontWeight: 400,
              color: '#0A0A0A',
              letterSpacing: '0.05em',
            }}
          >
            F<span style={{ color: '#F5C518' }}>A</span>ShiON
          </h1>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '11px',
              color: '#9E9E9E',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginTop: '6px',
            }}
          >
            Admin Access
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4px' }}>
            <GoldDivider width="40px" centered />
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '11px',
                fontWeight: 400,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#9E9E9E',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
              style={{
                width: '100%',
                padding: '12px 14px',
                fontFamily: "'Jost', sans-serif",
                fontSize: '14px',
                fontWeight: 300,
                color: '#0A0A0A',
                border: '1px solid #E0E0E0',
                outline: 'none',
                transition: 'border-color 0.3s ease',
                backgroundColor: '#FAFAFA',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#F5C518')}
              onBlur={(e) => (e.target.style.borderColor = '#E0E0E0')}
            />
          </div>

          <div>
            <label
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '11px',
                fontWeight: 400,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#9E9E9E',
                display: 'block',
                marginBottom: '6px',
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              style={{
                width: '100%',
                padding: '12px 14px',
                fontFamily: "'Jost', sans-serif",
                fontSize: '14px',
                fontWeight: 300,
                color: '#0A0A0A',
                border: '1px solid #E0E0E0',
                outline: 'none',
                transition: 'border-color 0.3s ease',
                backgroundColor: '#FAFAFA',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#F5C518')}
              onBlur={(e) => (e.target.style.borderColor = '#E0E0E0')}
            />
          </div>

          {error && (
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '13px',
                fontWeight: 300,
                color: '#EF4444',
                letterSpacing: '0.02em',
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '8px',
              width: '100%',
              padding: '14px',
              backgroundColor: loading ? '#C9A84C' : '#F5C518',
              color: '#0A0A0A',
              fontFamily: "'Jost', sans-serif",
              fontSize: '12px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
            onMouseEnter={(e) => {
              if (!loading) (e.currentTarget).style.backgroundColor = '#C9A84C'
            }}
            onMouseLeave={(e) => {
              if (!loading) (e.currentTarget).style.backgroundColor = '#F5C518'
            }}
          >
            {loading && (
              <span
                style={{
                  width: '14px',
                  height: '14px',
                  border: '2px solid #0A0A0A',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'admin-login-spin 0.8s linear infinite',
                }}
              />
            )}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <style>{`
          @keyframes admin-login-spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  )
}
