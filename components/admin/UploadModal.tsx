'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, UploadCloud, CheckCircle, AlertCircle } from 'lucide-react'
import type { Category, UploadFile } from '@/lib/types'

interface UploadModalProps {
  category: Category
  onClose: () => void
  onComplete: () => void
  addToast: (type: 'success' | 'error' | 'info', message: string) => void
}

function newUploadFile(file: File): UploadFile {
  return {
    file,
    id: Math.random().toString(36).slice(2),
    status: 'pending',
    progress: 0,
  }
}

const MAX_SIZE = 10 * 1024 * 1024

export default function UploadModal({
  category,
  onClose,
  onComplete,
  addToast,
}: UploadModalProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const addFiles = useCallback((raw: FileList | File[]) => {
    const arr = Array.from(raw)
    const next: UploadFile[] = arr.map((f) => {
      const base = newUploadFile(f)
      if (!f.type.startsWith('image/')) {
        return { ...base, status: 'error', error: 'Not an image file' }
      }
      if (f.size > MAX_SIZE) {
        return { ...base, status: 'error', error: 'File too large — 10MB max' }
      }
      return base
    })
    setFiles((prev) => [...prev, ...next])
  }, [])

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      addFiles(e.dataTransfer.files)
    },
    [addFiles]
  )

  const uploadAll = async () => {
    const pending = files.filter((f) => f.status === 'pending')
    if (pending.length === 0) return

    setUploading(true)
    let successCount = 0
    let errorCount = 0

    for (const uf of pending) {
      setFiles((prev) =>
        prev.map((f) => (f.id === uf.id ? { ...f, status: 'uploading', progress: 10 } : f))
      )

      const form = new FormData()
      form.append('file', uf.file)
      form.append('category', category)

      try {
        const res = await fetch('/api/images', { method: 'POST', body: form })

        setFiles((prev) =>
          prev.map((f) => (f.id === uf.id ? { ...f, progress: 80 } : f))
        )

        if (!res.ok) {
          const data = await res.json()
          setFiles((prev) =>
            prev.map((f) =>
              f.id === uf.id
                ? { ...f, status: 'error', error: data.error ?? 'Upload failed', progress: 0 }
                : f
            )
          )
          errorCount++
          continue
        }

        setFiles((prev) =>
          prev.map((f) => (f.id === uf.id ? { ...f, status: 'success', progress: 100 } : f))
        )
        successCount++
      } catch {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uf.id
              ? { ...f, status: 'error', error: 'Network error', progress: 0 }
              : f
          )
        )
        errorCount++
      }
    }

    setUploading(false)

    if (successCount > 0) {
      addToast('success', `${successCount} image(s) uploaded successfully`)
    }
    if (errorCount > 0) {
      addToast('error', `${errorCount} image(s) failed — check the server is running and Supabase is configured`)
    }
    if (successCount > 0) {
      onComplete()
      onClose()
    }
  }

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id))

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#FFFFFF',
          width: '100%',
          maxWidth: '520px',
          padding: '32px',
          boxShadow: '0 24px 80px rgba(0,0,0,0.2)',
          maxHeight: '85vh',
          overflow: 'auto',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '22px',
                fontWeight: 400,
                color: '#0A0A0A',
              }}
            >
              Add Images
            </h2>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '12px',
                color: '#9E9E9E',
                marginTop: '2px',
                textTransform: 'capitalize',
              }}
            >
              {category} collection
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9E9E9E' }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: `2px dashed ${dragging ? '#F5C518' : '#E0E0E0'}`,
            backgroundColor: dragging ? 'rgba(245,197,24,0.05)' : '#FAFAFA',
            padding: '48px 24px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            marginBottom: '20px',
          }}
        >
          <UploadCloud
            size={48}
            color={dragging ? '#F5C518' : '#9E9E9E'}
            style={{ margin: '0 auto 12px' }}
          />
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '14px',
              color: '#0A0A0A',
              marginBottom: '4px',
            }}
          >
            Drop images here
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '13px',
              color: '#F5C518',
              textDecoration: 'underline',
            }}
          >
            or click to browse
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '11px',
              color: '#9E9E9E',
              marginTop: '8px',
            }}
          >
            JPEG, PNG, WebP — max 10MB each
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => e.target.files && addFiles(e.target.files)}
            style={{ display: 'none' }}
          />
        </div>

        {/* File list */}
        {files.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {files.map((uf) => (
              <div
                key={uf.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  backgroundColor: '#F5F5F5',
                }}
              >
                {uf.status === 'success' ? (
                  <CheckCircle size={16} color="#4CAF50" />
                ) : uf.status === 'error' ? (
                  <AlertCircle size={16} color="#EF4444" />
                ) : (
                  <div
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      border: '2px solid #E0E0E0',
                      flexShrink: 0,
                    }}
                  />
                )}

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: '12px',
                      fontWeight: 400,
                      color: '#0A0A0A',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {uf.file.name}
                  </p>
                  {uf.error ? (
                    <p style={{ fontSize: '11px', color: '#EF4444', fontFamily: "'Jost', sans-serif" }}>
                      {uf.error}
                    </p>
                  ) : (
                    <p
                      style={{
                        fontSize: '11px',
                        color: '#9E9E9E',
                        fontFamily: "'Jost', sans-serif",
                      }}
                    >
                      {(uf.file.size / 1024 / 1024).toFixed(1)} MB
                    </p>
                  )}

                  {uf.status === 'uploading' && (
                    <div
                      style={{
                        width: '100%',
                        height: '2px',
                        backgroundColor: '#E0E0E0',
                        marginTop: '4px',
                        borderRadius: '1px',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${uf.progress}%`,
                          height: '100%',
                          backgroundColor: '#F5C518',
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  )}
                </div>

                {uf.status !== 'uploading' && (
                  <button
                    onClick={() => removeFile(uf.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9E9E9E' }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Upload button */}
        <button
          onClick={uploadAll}
          disabled={uploading || files.filter((f) => f.status === 'pending').length === 0}
          style={{
            width: '100%',
            backgroundColor: '#F5C518',
            color: '#0A0A0A',
            fontFamily: "'Jost', sans-serif",
            fontSize: '12px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            border: 'none',
            padding: '14px',
            cursor: 'pointer',
            opacity:
              uploading || files.filter((f) => f.status === 'pending').length === 0 ? 0.5 : 1,
            transition: 'opacity 0.3s ease, background-color 0.3s ease',
          }}
          onMouseEnter={(e) => {
            if (!uploading) (e.currentTarget).style.backgroundColor = '#C9A84C'
          }}
          onMouseLeave={(e) => {
            (e.currentTarget).style.backgroundColor = '#F5C518'
          }}
        >
          {uploading ? 'Uploading…' : `Upload ${files.filter((f) => f.status === 'pending').length} Image(s)`}
        </button>
      </motion.div>
    </div>
  )
}
