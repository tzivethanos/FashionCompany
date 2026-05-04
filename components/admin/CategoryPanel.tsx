'use client'

import { CATEGORIES } from '@/lib/constants'
import type { Category } from '@/lib/types'

interface CategoryPanelProps {
  active: Category
  onChange: (c: Category) => void
  mobile?: boolean
}

export default function CategoryPanel({ active, onChange, mobile = false }: CategoryPanelProps) {
  if (mobile) {
    return (
      <div
        style={{
          display: 'flex',
          gap: 0,
          borderBottom: '1px solid #E0E0E0',
          backgroundColor: '#FFFFFF',
          overflowX: 'auto',
        }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            style={{
              flex: 1,
              padding: '14px 16px',
              fontFamily: "'Jost', sans-serif",
              fontSize: '12px',
              fontWeight: active === cat.id ? 400 : 300,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: active === cat.id ? '#0A0A0A' : '#9E9E9E',
              background: 'none',
              border: 'none',
              borderBottom: active === cat.id ? '2px solid #F5C518' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div style={{ padding: '16px 0' }}>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            width: '100%',
            padding: '12px 24px',
            fontFamily: "'Jost', sans-serif",
            fontSize: '13px',
            fontWeight: active === cat.id ? 400 : 300,
            letterSpacing: '0.08em',
            textTransform: 'capitalize',
            color: active === cat.id ? '#0A0A0A' : '#9E9E9E',
            background: active === cat.id ? '#FFFFFF' : 'none',
            border: 'none',
            borderLeft: active === cat.id ? '3px solid #F5C518' : '3px solid transparent',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            textAlign: 'left',
          }}
          onMouseEnter={(e) => {
            if (active !== cat.id) (e.currentTarget).style.color = '#0A0A0A'
          }}
          onMouseLeave={(e) => {
            if (active !== cat.id) (e.currentTarget).style.color = '#9E9E9E'
          }}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )
}
