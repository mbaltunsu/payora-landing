import { clsx } from 'clsx'
import type { ReactNode } from 'react'

/**
 * Wrapper for clay illustrations: sizing, soft ground shadow, optional idle
 * float (object floats, shadow breathes in counter-phase).
 */
export function ClayIcon({
  children,
  size = 96,
  float = false,
  duration = 7,
  delay = 0,
  shadow = true,
  className,
}: {
  children: ReactNode
  size?: number
  float?: boolean
  duration?: number
  delay?: number
  shadow?: boolean
  className?: string
}) {
  const anim = float
    ? { animationDuration: `${duration}s`, animationDelay: `${delay}s` }
    : undefined

  return (
    <span
      className={clsx('relative inline-block', className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className={clsx('relative z-10 block', float && 'animate-float')} style={anim}>
        {children}
      </span>
      {shadow && (
        <span
          className={clsx(
            'absolute -bottom-[6%] left-1/2 block h-[12%] w-[64%] -translate-x-1/2 rounded-[50%]',
            float && 'animate-shadow-pulse',
          )}
          style={{
            background: 'radial-gradient(ellipse at center, rgb(10 92 91 / 0.38), transparent 70%)',
            ...anim,
          }}
        />
      )}
    </span>
  )
}
