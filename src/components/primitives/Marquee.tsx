import { useRef } from 'react'
import { useInView } from 'motion/react'
import { clsx } from 'clsx'
import type { ReactNode } from 'react'

/**
 * Infinite marquee: track rendered twice, CSS keyframe translates -50%.
 * Animation pauses while offscreen.
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className,
}: {
  children: ReactNode
  duration?: number
  reverse?: boolean
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)

  return (
    <div ref={ref} className={clsx('mask-fade-x overflow-hidden', className)}>
      <div
        className={clsx(
          'flex w-max',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
        style={{
          animationDuration: `${duration}s`,
          animationPlayState: inView ? 'running' : 'paused',
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
