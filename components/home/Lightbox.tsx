'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Image as ImageType } from '@/lib/types'

interface LightboxProps {
  images: ImageType[]
  currentIndex: number
  onClose: () => void
  onNext: () => void
  onPrev: () => void
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  const current = images[currentIndex]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNext, onPrev])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        backgroundColor: 'rgba(0,0,0,0.95)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '20px',
          right: '24px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#FFFFFF',
          zIndex: 61,
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#F5C518')}
        onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#FFFFFF')}
        aria-label="Close lightbox"
      >
        <X size={28} />
      </button>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        style={{
          position: 'absolute',
          left: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#FFFFFF',
          zIndex: 61,
          padding: '8px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => ((e.currentTarget).style.color = '#F5C518')}
        onMouseLeave={(e) => ((e.currentTarget).style.color = '#FFFFFF')}
        aria-label="Previous image"
      >
        <ChevronLeft size={40} />
      </button>

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            maxHeight: '90vh',
            maxWidth: '90vw',
            position: 'relative',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.url}
            alt={current.alt || 'Fashion image'}
            style={{
              maxHeight: '90vh',
              maxWidth: '90vw',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext() }}
        style={{
          position: 'absolute',
          right: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#FFFFFF',
          zIndex: 61,
          padding: '8px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => ((e.currentTarget).style.color = '#F5C518')}
        onMouseLeave={(e) => ((e.currentTarget).style.color = '#FFFFFF')}
        aria-label="Next image"
      >
        <ChevronRight size={40} />
      </button>

      {/* Counter */}
      <div
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'Jost', sans-serif",
          fontWeight: 300,
          fontSize: '13px',
          color: '#FFFFFF',
          letterSpacing: '0.08em',
          zIndex: 61,
        }}
      >
        {currentIndex + 1} / {images.length}
      </div>
    </motion.div>
  )
}
