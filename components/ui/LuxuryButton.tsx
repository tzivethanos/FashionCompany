'use client'

import { clsx } from 'clsx'

interface LuxuryButtonProps {
  variant?: 'primary' | 'outline' | 'ghost'
  children: React.ReactNode
  onClick?: () => void
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
}

export default function LuxuryButton({
  variant = 'primary',
  children,
  onClick,
  loading = false,
  type = 'button',
  disabled = false,
  className,
}: LuxuryButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center gap-2',
        'font-body font-normal text-xs tracking-wide uppercase',
        'px-7 py-3 transition-all duration-300',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        {
          'bg-gold text-brand-black hover:bg-gold-muted': variant === 'primary',
          'border border-gold text-gold hover:bg-gold hover:text-brand-black': variant === 'outline',
          'text-brand-grey hover:text-brand-black underline': variant === 'ghost',
        },
        className
      )}
    >
      {loading ? (
        <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </button>
  )
}
