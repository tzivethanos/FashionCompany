interface GoldDividerProps {
  width?: string
  centered?: boolean
}

export default function GoldDivider({ width = '40px', centered = false }: GoldDividerProps) {
  return (
    <div
      style={{
        width,
        height: '1px',
        backgroundColor: 'var(--gold)',
        margin: centered ? '12px auto' : '12px 0',
      }}
    />
  )
}
