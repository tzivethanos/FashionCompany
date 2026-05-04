'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import Lightbox from './Lightbox'
import SkeletonGrid from '@/components/ui/SkeletonGrid'
import type { Category, Image as ImageType } from '@/lib/types'

interface GalleryModalProps {
  category: Category
  onClose: () => void
}

export default function GalleryModal({ category, onClose }: GalleryModalProps) {
  const [images, setImages] = useState<ImageType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const fetchImages = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch(`/api/images?category=${category}`, { cache: 'no-store' })
      if (!res.ok) throw new Error(`Server returned ${res.status}`)
      const data = await res.json()
      console.log('=== GALLERY DEBUG === category:', category, '| images:', data.images?.length ?? 0, '| first URL:', data.images?.[0]?.url ?? 'none')
      setImages(data.images ?? [])
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [category])

  useEffect(() => {
    fetchImages()
  }, [fetchImages])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxIndex === null) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, lightboxIndex])

  const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          backgroundColor: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            backgroundColor: '#FFFFFF',
            borderBottom: '1px solid #E0E0E0',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            zIndex: 10,
            flexShrink: 0,
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '24px',
                fontWeight: 400,
                color: '#0A0A0A',
              }}
            >
              {categoryLabel}
            </span>
            {!loading && (
              <span
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 300,
                  fontSize: '13px',
                  color: '#9E9E9E',
                  marginLeft: '12px',
                }}
              >
                {images.length} {images.length === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#0A0A0A',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => ((e.currentTarget).style.color = '#F5C518')}
            onMouseLeave={(e) => ((e.currentTarget).style.color = '#0A0A0A')}
            aria-label="Close gallery"
          >
            <X size={24} />
          </button>
        </div>

        {/* Grid content */}
        <div style={{ overflow: 'auto', flex: 1, padding: '16px' }}>
          {loading ? (
            <SkeletonGrid columns={3} count={9} aspectSquare={false} />
          ) : error ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '400px',
                gap: '16px',
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '20px',
                  color: '#9E9E9E',
                }}
              >
                Unable to load images
              </p>
              <button
                onClick={fetchImages}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '12px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#F5C518',
                  background: 'none',
                  border: '1px solid #F5C518',
                  padding: '10px 24px',
                  cursor: 'pointer',
                }}
              >
                Retry
              </button>
            </div>
          ) : images.length === 0 ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '400px',
                gap: '12px',
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '22px',
                  color: '#9E9E9E',
                  fontWeight: 300,
                }}
              >
                No images yet
              </p>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '13px',
                  color: '#9E9E9E',
                  fontWeight: 300,
                }}
              >
                Check back soon
              </p>
            </div>
          ) : (
            <div
              style={{
                columns: '3 300px',
                columnGap: '4px',
              }}
            >
              {images.map((img, idx) => (
                <GalleryImage
                  key={img.id}
                  image={img}
                  onClick={() => setLightboxIndex(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNext={() => setLightboxIndex((i) => ((i ?? 0) + 1) % images.length)}
          onPrev={() =>
            setLightboxIndex((i) => ((i ?? 0) - 1 + images.length) % images.length)
          }
        />
      )}
    </AnimatePresence>
  )
}

function GalleryImage({
  image,
  onClick,
}: {
  image: ImageType
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        breakInside: 'avoid',
        marginBottom: '4px',
        cursor: 'zoom-in',
        display: 'block',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.url}
        alt={image.alt || 'Fashion image'}
        loading="lazy"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
      {hovered && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.15)',
            boxShadow: 'inset 0 0 0 2px #F5C518',
            transition: 'opacity 0.3s ease',
          }}
        />
      )}
    </div>
  )
}
