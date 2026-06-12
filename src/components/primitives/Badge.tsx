import { clsx } from 'clsx'
import type { ReactNode } from 'react'

export function Badge({
  children,
  variant = 'soft',
  className,
}: {
  children: ReactNode
  variant?: 'soft' | 'outline' | 'dark' | 'sand'
  className?: string
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold',
        variant === 'soft' && 'bg-aqua text-teal-deep',
        variant === 'outline' && 'border border-ink/15 bg-white/60 text-ink-soft',
        variant === 'dark' && 'bg-white/10 text-white',
        variant === 'sand' && 'bg-sand/30 text-[#8a5a14]',
        className,
      )}
    >
      {children}
    </span>
  )
}
