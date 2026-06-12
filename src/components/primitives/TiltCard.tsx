import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { clsx } from 'clsx'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * 3D tilt card with a pointer-tracking glare.
 * Tilt + glare are compositor-only (transform / opacity / background-position
 * via CSS vars on a static gradient layer).
 */
export function TiltCard({
  children,
  className,
  maxTilt = 7,
}: {
  children: ReactNode
  className?: string
  maxTilt?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glareOpacity = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 180, damping: 18 })
  const sry = useSpring(ry, { stiffness: 180, damping: 18 })
  const reduced = useReducedMotion()

  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.55), transparent 65%)`

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== 'mouse') return
    const rect = ref.current!.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    ry.set((px - 0.5) * 2 * maxTilt)
    rx.set(-(py - 0.5) * 2 * maxTilt)
    gx.set(px * 100)
    gy.set(py * 100)
    glareOpacity.set(1)
  }

  const onLeave = () => {
    rx.set(0)
    ry.set(0)
    glareOpacity.set(0)
  }

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={ref}
        className={clsx('relative h-full will-change-transform', className)}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: glare, opacity: glareOpacity }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </div>
  )
}
