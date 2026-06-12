import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'motion/react'
import type { MotionValue } from 'motion/react'
import type { RefObject } from 'react'
import { useReducedMotion } from './useReducedMotion'

export interface MouseParallax {
  /** -0.5 .. 0.5 across the container, spring-smoothed */
  mx: MotionValue<number>
  my: MotionValue<number>
}

/**
 * One pointermove listener on `ref`, exposed as normalized spring values.
 * Inactive on coarse pointers and under reduced motion.
 */
export function useMouseParallax(ref: RefObject<HTMLElement | null>): MouseParallax {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 })
  const my = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      rawX.set((e.clientX - rect.left) / rect.width - 0.5)
      rawY.set((e.clientY - rect.top) / rect.height - 0.5)
    }
    const onLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    el.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave, { passive: true })
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [ref, rawX, rawY, reduced])

  return { mx, my }
}
