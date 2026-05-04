'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>

      {/* Split: δύο φωτο δίπλα-δίπλα */}
      <div style={{ display: 'flex', height: '100%' }}>

        {/* Αριστερά — μαύρο φόρεμα */}
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <Image
            src="/hero-1.jpg"
            alt="FAShiON black dress"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
            priority
            quality={90}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 100%)',
          }} />
        </div>

        {/* Κάθετη χρυσή γραμμή διαχωρισμού */}
        <div style={{
          width: '1px',
          backgroundColor: '#F5C518',
          flexShrink: 0,
          zIndex: 5,
        }} />

        {/* Δεξιά — καφέ φόρεμα */}
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <Image
            src="/hero-2.jpg"
            alt="FAShiON brown dress"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
            priority
            quality={90}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to left, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.04) 100%)',
          }} />
        </div>
      </div>

      {/* Logo κεντραρισμένο πάνω και στις δύο */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
          style={{
            backgroundColor: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(2px)',
            borderRadius: '4px',
            padding: '16px 28px',
          }}
        >
          <Image
            src="/logo.png"
            alt="FAShiON"
            width={260}
            height={130}
            style={{
              width: 'clamp(150px, 16vw, 260px)',
              height: 'auto',
              display: 'block',
            }}
            priority
          />
        </motion.div>

        {/* Χρυσή γραμμή */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.7, ease: 'easeOut' }}
          style={{
            width: '80px',
            height: '1px',
            backgroundColor: '#F5C518',
            marginTop: '16px',
          }}
        />

        {/* Lefkimmi, Corfu */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: 'easeOut' }}
          style={{
            fontFamily: "'Jost', sans-serif",
            fontWeight: 300,
            fontSize: '13px',
            color: '#FFFFFF',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            marginTop: '12px',
          }}
        >
          Lefkimmi, Corfu
        </motion.p>
      </div>

      {/* Scroll chevron */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
        }}
      >
        <ChevronDown size={24} color="rgba(255,255,255,0.7)" />
      </motion.div>

    </section>
  )
}
