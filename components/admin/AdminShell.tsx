'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence } from 'framer-motion'
import { LogOut, Plus } from 'lucide-react'
import CategoryPanel from './CategoryPanel'
import ImageGrid from './ImageGrid'
import UploadModal from './UploadModal'
import Toast from './Toast'
import type { Category, ToastMessage } from '@/lib/types'

export default function AdminShell() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = useState<Category>('women')
  const [showUpload, setShowUpload] = useState(false)
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [refreshKey, setRefreshKey] = useState(0)

  const addToast = useCallback(
    (type: ToastMessage['type'], message: string) => {
      const id = Math.random().toString(36).slice(2)
      setToasts((prev) => [...prev, { id, type, message }])
    },
    []
  )

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const handleUploadComplete = () => {
    setRefreshKey((k) => k + 1)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F5F5F5' }}>
      {/* Sidebar — desktop */}
      <aside
        className="hidden md:flex"
        style={{
          width: '256px',
          flexShrink: 0,
          backgroundColor: '#F5F5F5',
          borderRight: '1px solid #E0E0E0',
          flexDirection: 'column',
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        {/* Logo */}
        <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid #E0E0E0' }}>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '20px',
              fontWeight: 400,
              color: '#0A0A0A',
              letterSpacing: '0.05em',
            }}
          >
            F<span style={{ color: '#F5C518' }}>A</span>ShiON
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '11px',
              color: '#9E9E9E',
              marginTop: '3px',
              letterSpacing: '0.05em',
            }}
          >
            Admin Panel
          </p>
        </div>

        {/* Nav */}
        <div style={{ flex: 1 }}>
          <CategoryPanel active={activeCategory} onChange={setActiveCategory} />
        </div>

        {/* Logout */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #E0E0E0' }}>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'Jost', sans-serif",
              fontSize: '13px',
              fontWeight: 300,
              color: '#9E9E9E',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.3s ease',
              letterSpacing: '0.05em',
            }}
            onMouseEnter={(e) => ((e.currentTarget).style.color = '#EF4444')}
            onMouseLeave={(e) => ((e.currentTarget).style.color = '#9E9E9E')}
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Mobile tab bar */}
        <div className="md:hidden">
          <CategoryPanel active={activeCategory} onChange={setActiveCategory} mobile />
        </div>

        {/* Top bar */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid #E0E0E0',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '22px',
                fontWeight: 400,
                color: '#0A0A0A',
                textTransform: 'capitalize',
              }}
            >
              {activeCategory} Collection
            </h1>
          </div>

          <button
            onClick={() => setShowUpload(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#F5C518',
              color: '#0A0A0A',
              fontFamily: "'Jost', sans-serif",
              fontSize: '12px',
              fontWeight: 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              border: 'none',
              padding: '10px 20px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => ((e.currentTarget).style.backgroundColor = '#C9A84C')}
            onMouseLeave={(e) => ((e.currentTarget).style.backgroundColor = '#F5C518')}
          >
            <Plus size={16} />
            Add Images
          </button>
        </div>

        {/* Image grid */}
        <ImageGrid
          category={activeCategory}
          onAddImages={() => setShowUpload(true)}
          addToast={addToast}
          refreshKey={refreshKey}
        />
      </div>

      {/* Upload modal */}
      <AnimatePresence>
        {showUpload && (
          <UploadModal
            category={activeCategory}
            onClose={() => setShowUpload(false)}
            onComplete={handleUploadComplete}
            addToast={addToast}
          />
        )}
      </AnimatePresence>

      {/* Toasts */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
