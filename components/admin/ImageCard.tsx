'use client'

import { useState, useRef } from 'react'
import { RefreshCw, Trash2 } from 'lucide-react'
import type { Image as ImageType } from '@/lib/types'

interface ImageCardProps {
  image: ImageType
  onDelete: (id: string) => Promise<void>
  onReplace: (id: string, file: File) => Promise<void>
}

export default function ImageCard({ image, onDelete, onReplace }: ImageCardProps) {
  const [hovered, setHovered] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [replacing, setReplacing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDelete = async () => {
    setDeleting(true)
    await onDelete(image.id)
    setDeleting(false)
    setConfirmDelete(false)
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setReplacing(true)
    await onReplace(image.id, file)
    setReplacing(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          aspectRatio: '1 / 1',
          overflow: 'hidden',
          backgroundColor: '#F5F5F5',
          position: 'relative',
          cursor: 'pointer',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.url}
          alt={image.alt || 'Fashion image'}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />

        {/* Hover overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.45)',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={replacing}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '4px',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => ((e.currentTarget).style.background = 'rgba(245,197,24,0.3)')}
            onMouseLeave={(e) =>
              ((e.currentTarget).style.background = 'rgba(255,255,255,0.15)')
            }
            aria-label="Replace image"
          >
            <RefreshCw size={18} color="#FFFFFF" />
          </button>

          <button
            onClick={() => setConfirmDelete(true)}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '4px',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => ((e.currentTarget).style.background = 'rgba(239,68,68,0.3)')}
            onMouseLeave={(e) =>
              ((e.currentTarget).style.background = 'rgba(255,255,255,0.15)')
            }
            aria-label="Delete image"
          >
            <Trash2 size={18} color="#FFFFFF" />
          </button>
        </div>
      </div>

      {/* Date */}
      <p
        style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '11px',
          color: '#9E9E9E',
          marginTop: '6px',
          paddingLeft: '2px',
        }}
      >
        {new Date(image.created_at).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })}
      </p>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {/* Delete confirmation dialog */}
      {confirmDelete && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={() => setConfirmDelete(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              padding: '32px',
              maxWidth: '400px',
              width: '90%',
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '20px',
                fontWeight: 400,
                color: '#0A0A0A',
                marginBottom: '8px',
              }}
            >
              Delete this image?
            </p>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '13px',
                color: '#9E9E9E',
                marginBottom: '24px',
              }}
            >
              This cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setConfirmDelete(false)}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '12px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#9E9E9E',
                  background: 'none',
                  border: '1px solid #E0E0E0',
                  padding: '10px 20px',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '12px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  background: '#EF4444',
                  border: 'none',
                  padding: '10px 20px',
                  cursor: 'pointer',
                  opacity: deleting ? 0.6 : 1,
                }}
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
