import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeUp, staggerGroup, VIEWPORT } from '@/lib/motion'

interface RevealProps {
  children: ReactNode
  variants?: Variants
  delay?: number
  className?: string
}

/** Single element scroll reveal */
export function Reveal({ children, variants = fadeUp, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={variants}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  )
}

interface StaggerProps {
  children: ReactNode
  stagger?: number
  delay?: number
  className?: string
}

/** Parent that staggers all StaggerItem children when scrolled into view */
export function Stagger({ children, stagger = 0.09, delay = 0, className }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerGroup(stagger, delay)}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  variants = fadeUp,
  className,
}: {
  children: ReactNode
  variants?: Variants
  className?: string
}) {
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  )
}
