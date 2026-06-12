import type { Variants } from 'motion/react'

export const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1]
export const EASE_SPRING: [number, number, number, number] = [0.34, 1.56, 0.64, 1]

/** Default viewport config: animate once, slightly before fully visible */
export const VIEWPORT = { once: true, margin: '-80px 0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
}

export const blurIn: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: EASE_OUT },
  },
}

export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.82 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 22 },
  },
}

/** Parent that staggers its children's `hidden -> visible` variants */
export const staggerGroup = (stagger = 0.09, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
})
