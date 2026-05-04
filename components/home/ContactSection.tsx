'use client'

import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import GoldDivider from '@/components/ui/GoldDivider'
import { SITE, HOURS } from '@/lib/constants'
import { fadeUp, stagger } from '@/lib/animations'

function isCurrentlyOpen(): boolean {
  const now = new Date()
  const day = now.getDay()
  const hours = now.getHours()
  const minutes = now.getMinutes()
  const currentMinutes = hours * 60 + minutes

  const todayHours = HOURS.find((h) => h.indices.includes(day))
  if (!todayHours || todayHours.slots[0] === 'Closed') return false

  return todayHours.slots.some((slot) => {
    const [start, end] = slot.split(' – ')
    const [sh, sm] = start.split(':').map(Number)
    const [eh, em] = end.split(':').map(Number)
    return currentMinutes >= sh * 60 + sm && currentMinutes <= eh * 60 + em
  })
}

export default function ContactSection() {
  const today = new Date().getDay()
  const openNow = isCurrentlyOpen()

  return (
    <section id="contact" style={{ backgroundColor: '#0A0A0A', padding: '96px 0' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label">
              Find Us
            </motion.p>
            <motion.div variants={fadeUp}>
              <GoldDivider />
            </motion.div>

            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '48px',
                fontWeight: 300,
                color: '#FFFFFF',
                marginTop: '24px',
                lineHeight: 1,
              }}
            >
              F<span style={{ color: '#F5C518' }}>A</span>ShiON
            </motion.h2>

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '14px',
                color: '#9E9E9E',
                letterSpacing: '0.08em',
                marginTop: '8px',
              }}
            >
              Lefkimmi, Corfu, Greece
            </motion.p>

            <motion.div
              variants={stagger}
              style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <ContactItem
                icon={<Phone size={18} color="#F5C518" />}
                text={SITE.phone}
                href={`tel:${SITE.phone}`}
              />
              <ContactItem
                icon={<Mail size={18} color="#F5C518" />}
                text={SITE.email}
                href={`mailto:${SITE.email}`}
              />
              <ContactItem
                icon={<MapPin size={18} color="#F5C518" />}
                text="View on Google Maps"
                href={SITE.mapsUrl}
                external
              />
              <ContactItem
                icon={<ExternalLink size={18} color="#F5C518" />}
                text="Fashion Lefkimmi"
                href={SITE.facebookUrl}
                external
              />
            </motion.div>
          </motion.div>

          {/* Right: Opening Hours */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label">
              Opening Hours
            </motion.p>
            <motion.div variants={fadeUp}>
              <GoldDivider />
            </motion.div>

            {/* Open Now badge */}
            <motion.div
              variants={fadeUp}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px' }}
            >
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: openNow ? '#4CAF50' : '#9E9E9E',
                }}
              />
              <span
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 400,
                  fontSize: '12px',
                  color: openNow ? '#4CAF50' : '#9E9E9E',
                  letterSpacing: '0.08em',
                }}
              >
                {openNow ? 'Open Now' : 'Closed Now'}
              </span>
            </motion.div>

            <motion.div
              variants={stagger}
              style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '0' }}
            >
              {HOURS.map((entry) => {
                const isToday = entry.indices.includes(today)
                const isClosed = entry.slots[0] === 'Closed'
                return (
                  <motion.div
                    key={entry.days}
                    variants={fadeUp}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      padding: '12px 0',
                      paddingLeft: isToday ? '12px' : '0',
                      borderLeft: isToday ? '2px solid #F5C518' : '2px solid transparent',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 300,
                        fontSize: '13px',
                        color: isToday ? '#F5C518' : '#FFFFFF',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {entry.days}
                    </span>
                    <div style={{ textAlign: 'right' }}>
                      {entry.slots.map((slot) => (
                        <p
                          key={slot}
                          style={{
                            fontFamily: "'Jost', sans-serif",
                            fontWeight: 300,
                            fontSize: '13px',
                            color: isClosed ? 'rgba(158,158,158,0.5)' : '#9E9E9E',
                            letterSpacing: '0.05em',
                          }}
                        >
                          {slot}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div style={{ marginTop: '64px', borderTop: '1px solid #F5C518', paddingTop: '24px', textAlign: 'center' }}>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: '11px',
              color: '#9E9E9E',
              letterSpacing: '0.08em',
            }}
          >
            © 2025 F<span style={{ color: '#F5C518' }}>A</span>ShiON Lefkimmi. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}

function ContactItem({
  icon,
  text,
  href,
  external = false,
}: {
  icon: React.ReactNode
  text: string
  href: string
  external?: boolean
}) {
  return (
    <motion.a
      variants={fadeUp}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontFamily: "'Jost', sans-serif",
        fontWeight: 300,
        fontSize: '14px',
        color: '#FFFFFF',
        textDecoration: 'none',
        transition: 'color 0.4s ease',
      }}
      onMouseEnter={(e) => ((e.currentTarget).style.color = '#F5C518')}
      onMouseLeave={(e) => ((e.currentTarget).style.color = '#FFFFFF')}
    >
      {icon}
      {text}
    </motion.a>
  )
}
