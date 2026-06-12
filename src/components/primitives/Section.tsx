import { clsx } from 'clsx'
import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  /** width of the inner container */
  width?: 'default' | 'wide' | 'full'
  dark?: boolean
}

export function Section({ id, children, className, width = 'default', dark }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={clsx('relative', dark && 'dark-section', className)}
    >
      <div
        className={clsx(
          'mx-auto px-5 sm:px-8',
          width === 'default' && 'max-w-6xl',
          width === 'wide' && 'max-w-7xl',
          width === 'full' && 'max-w-none px-0 sm:px-0',
        )}
      >
        {children}
      </div>
    </section>
  )
}
