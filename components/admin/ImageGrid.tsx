'use client'

import { useState, useEffect, useCallback } from 'react'
import { UploadCloud } from 'lucide-react'
import ImageCard from './ImageCard'
import SkeletonGrid from '@/components/ui/SkeletonGrid'
import type { Category, Image } from '@/lib/types'

interface ImageGridProps {
  category: Category
  onAddImages: () => void
  addToast: (type: 'success' | 'error' | 'info', message: string) => void
  refreshKey: number
}

export default function ImageGrid({ category, onAddImages, addToast, refreshKey }: ImageGridProps) {
  const [images, setImages] = useState<Image[]>([])
  const [loading, setLoading] = useState(true)

  const fetchImages = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/images?category=${category}`)
      if (!res.ok) throw new Error('Failed to load')
      const data = await res.json()
      setImages(data.images ?? [])
    } catch {
      addToast('error', 'Failed to load images')
    } finally {
      setLoading(false)
    }
  }, [category, addToast])

  useEffect(() => {
    fetchImages()
  }, [fetchImages, refreshKey])

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/images/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      setImages((prev) => prev.filter((img) => img.id !== id))
      addToast('success', 'Image deleted')
    } catch {
      addToast('error', 'Failed to delete image')
    }
  }

  const handleReplace = async (id: string, file: File) => {
    const form = new FormData()
    form.append('file', file)
    try {
      const res = await fetch(`/api/images/${id}`, { method: 'PATCH', body: form })
      if (!res.ok) throw new Error('Replace failed')
      const data = await res.json()
      setImages((prev) => prev.map((img) => (img.id === id ? data.image : img)))
      addToast('success', 'Image replaced')
    } catch {
      addToast('error', 'Failed to replace image')
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <SkeletonGrid columns={4} count={8} />
      </div>
    )
  }

  if (images.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '400px',
          gap: '20px',
        }}
      >
        <UploadCloud size={56} color="#9E9E9E" />
        <div style={{ textAlign: 'center' }}>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '22px',
              fontWeight: 400,
              color: '#0A0A0A',
              marginBottom: '8px',
            }}
          >
            No images yet
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '13px',
              color: '#9E9E9E',
            }}
          >
            Upload your first image to get started
          </p>
        </div>
        <button
          onClick={onAddImages}
          style={{
            backgroundColor: '#F5C518',
            color: '#0A0A0A',
            fontFamily: "'Jost', sans-serif",
            fontSize: '12px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            border: 'none',
            padding: '14px 32px',
            cursor: 'pointer',
          }}
        >
          Add Images
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          image={image}
          onDelete={handleDelete}
          onReplace={handleReplace}
        />
      ))}
    </div>
  )
}
