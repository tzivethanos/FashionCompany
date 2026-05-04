'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          fontFamily: "'Jost', sans-serif",
          backgroundColor: '#0A0A0A',
          color: '#FFFFFF',
        }}
      >
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Something went wrong</h2>
        <button
          onClick={reset}
          style={{
            backgroundColor: '#F5C518',
            color: '#0A0A0A',
            border: 'none',
            padding: '12px 28px',
            cursor: 'pointer',
            fontSize: '13px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          Try again
        </button>
      </body>
    </html>
  )
}
