'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import type { ToastMessage } from '@/lib/types'

interface ToastProps {
  toasts: ToastMessage[]
  onDismiss: (id: string) => void
}

export default function Toast({ toasts, onDismiss }: ToastProps) {
  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        maxWidth: '380px',
      }}
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  )
}

function ToastItem({ toast, onDismiss }: { toast: ToastMessage; onDismiss: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3000)
    return () => clearTimeout(timer)
  }, [toast.id, onDismiss])

  const borderColor =
    toast.type === 'success' ? '#4CAF50' : toast.type === 'error' ? '#EF4444' : '#F5C518'

  const Icon =
    toast.type === 'success' ? CheckCircle : toast.type === 'error' ? AlertCircle : Info

  const iconColor = borderColor

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 60 }}
      transition={{ duration: 0.3 }}
      style={{
        backgroundColor: '#FFFFFF',
        borderLeft: `3px solid ${borderColor}`,
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
        minWidth: '280px',
      }}
    >
      <Icon size={18} color={iconColor} style={{ flexShrink: 0, marginTop: '1px' }} />
      <p
        style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '13px',
          color: '#0A0A0A',
          flex: 1,
          lineHeight: 1.4,
        }}
      >
        {toast.message}
      </p>
      <button
        onClick={() => onDismiss(toast.id)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#9E9E9E',
          flexShrink: 0,
          transition: 'color 0.2s ease',
        }}
        onMouseEnter={(e) => ((e.currentTarget).style.color = '#0A0A0A')}
        onMouseLeave={(e) => ((e.currentTarget).style.color = '#9E9E9E')}
        aria-label="Dismiss"
      >
        <X size={16} />
      </button>
    </motion.div>
  )
}
