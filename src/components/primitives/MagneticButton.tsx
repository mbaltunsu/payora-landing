import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * Magnetic hover wrapper — the child gently follows a fine pointer (±8px).
 * Pure enhancement: keyboard/touch behavior untouched.
 */
export function MagneticButton({
  children,
  className,
  strength = 8,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  const reduced = useReducedMotion()

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== 'mouse') return
    const rect = ref.current!.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: 'inline-block' }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}
