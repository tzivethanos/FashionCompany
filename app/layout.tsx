import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FAShiON — Luxury Boutique | Lefkimmi, Corfu',
  description:
    'Affordable luxury fashion in Lefkimmi, Corfu, Greece. Discover our women, men and kids collections.',
  keywords: ['fashion', 'boutique', 'Lefkimmi', 'Corfu', 'Greece', 'luxury', 'clothing'],
  openGraph: {
    title: 'FAShiON — Luxury Boutique | Lefkimmi, Corfu',
    description: 'Affordable luxury fashion in Lefkimmi, Corfu, Greece.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0A',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
