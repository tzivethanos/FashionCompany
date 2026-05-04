'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#contact' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: 'all 0.4s ease',
          backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
          borderBottom: scrolled ? '1px solid #E0E0E0' : 'none',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '22px',
                fontWeight: 400,
                color: scrolled ? '#0A0A0A' : '#FFFFFF',
                transition: 'color 0.4s ease',
                letterSpacing: '0.05em',
              }}
            >
              F<span style={{ color: '#F5C518' }}>A</span>ShiON
            </span>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: 'italic',
                fontSize: '10px',
                color: '#F5C518',
                letterSpacing: '0.08em',
                marginTop: '1px',
              }}
            >
              enjoy shopping
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 400,
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: scrolled ? '#0A0A0A' : '#FFFFFF',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'color 0.4s ease',
                  padding: '4px 0',
                  position: 'relative',
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#F5C518')}
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = scrolled ? '#0A0A0A' : '#FFFFFF')
                }
              >
                {link.label}
              </button>
            ))}

            <Link
              href="/admin"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                fontSize: '11px',
                color: '#9E9E9E',
                textDecoration: 'none',
                opacity: 0.4,
                transition: 'opacity 0.3s ease',
                letterSpacing: '0.08em',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = '1')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = '0.4')}
            >
              Admin ↗
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} color={scrolled ? '#0A0A0A' : '#FFFFFF'} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: '#0A0A0A',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <button
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} color="#FFFFFF" />
          </button>

          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '36px',
                  fontWeight: 300,
                  color: '#FFFFFF',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#F5C518')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#FFFFFF')}
              >
                {link.label}
              </button>
            ))}

            <Link
              href="/admin"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: '14px',
                fontWeight: 300,
                color: '#9E9E9E',
                letterSpacing: '0.1em',
                marginTop: '16px',
              }}
              onClick={() => setMobileOpen(false)}
            >
              Admin ↗
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
