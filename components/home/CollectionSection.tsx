'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import GoldDivider from '@/components/ui/GoldDivider'
import GalleryModal from './GalleryModal'
import { stagger, fadeUp } from '@/lib/animations'
import type { Category } from '@/lib/types'

const cards = [
  {
    id: 'women' as Category,
    label: 'ΓΥΝΑΙΚΕΙΑ',
    subtitle: 'New Arrivals',
    image: '/collection-women.jpg',
  },
  {
    id: 'men' as Category,
    label: 'ΑΝΔΡΙΚΑ',
    subtitle: 'Spring Collection',
    image: '/collection-men.jpg',
  },
  {
    id: 'kids' as Category,
    label: 'ΠΑΙΔΙΚΑ',
    subtitle: 'Little Ones',
    image: '/collection-kids.jpg',
  },
]

export default function CollectionSection() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null)

  return (
    <>
      <section id="collections" className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="section-label">Our Collections</p>
            <GoldDivider centered width="40px" />
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '32px',
                fontWeight: 300,
                color: '#9E9E9E',
                marginTop: '16px',
              }}
            >
              Discover the new season
            </p>
          </motion.div>

          {/* Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {cards.map((card) => (
              <CategoryCard
                key={card.id}
                card={card}
                onClick={() => setActiveCategory(card.id)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {activeCategory && (
        <GalleryModal
          category={activeCategory}
          onClose={() => setActiveCategory(null)}
        />
      )}
    </>
  )
}

function CategoryCard({
  card,
  onClick,
}: {
  card: (typeof cards)[0]
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        aspectRatio: '3/4',
        overflow: 'hidden',
        cursor: 'pointer',
        position: 'relative',
        background: '#1A1A1A',
        border: hovered ? '1px solid #F5C518' : '1px solid transparent',
        transition: 'border-color 0.4s ease',
      }}
    >
      {/* Photo background */}
      <Image
        src={card.image}
        alt={card.label}
        fill
        style={{
          objectFit: 'cover',
          objectPosition: 'center top',
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform 0.6s ease',
        }}
        sizes="(max-width: 768px) 100vw, 33vw"
      />

      {/* Dark gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.05) 100%)',
        }}
      />

      {/* Bottom content */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '32px',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          transition: 'transform 0.4s ease',
        }}
      >
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '42px',
            fontWeight: 300,
            color: '#FFFFFF',
            letterSpacing: '0.2em',
            lineHeight: 1,
          }}
        >
          {card.label}
        </h2>

        <div
          style={{
            width: hovered ? '64px' : '32px',
            height: '1px',
            backgroundColor: '#F5C518',
            marginTop: '12px',
            transition: 'width 0.4s ease',
          }}
        />

        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '12px',
            letterSpacing: '0.15em',
            color: '#F5C518',
            marginTop: '8px',
            textTransform: 'uppercase',
          }}
        >
          {card.subtitle}
        </p>

        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '11px',
            letterSpacing: '0.1em',
            color: 'rgba(255,255,255,0.7)',
            marginTop: '6px',
          }}
        >
          Explore{' '}
          <span
            style={{
              display: 'inline-block',
              transform: hovered ? 'translateX(4px)' : 'translateX(0)',
              transition: 'transform 0.4s ease',
            }}
          >
            →
          </span>
        </p>
      </div>
    </motion.div>
  )
}
