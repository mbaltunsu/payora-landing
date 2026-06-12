import { clsx } from 'clsx'
import { motion } from 'motion/react'
import { blurIn, fadeUp, staggerGroup, VIEWPORT } from '@/lib/motion'

interface SectionHeadingProps {
  /** must match the parent Section id for aria-labelledby */
  sectionId: string
  eyebrow?: string
  title: string
  titleAccent?: string
  subtitle?: string
  align?: 'center' | 'left'
  dark?: boolean
  className?: string
}

export function SectionHeading({
  sectionId,
  eyebrow,
  title,
  titleAccent,
  subtitle,
  align = 'center',
  dark,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={clsx(
        'mb-12 flex flex-col gap-4 sm:mb-16',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerGroup(0.12)}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className={clsx(
            'inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full px-4 py-1.5 text-center text-xs font-semibold tracking-wide uppercase',
            dark ? 'bg-white/10 text-turquoise-soft' : 'bg-aqua text-teal-deep',
          )}
        >
          <span className="size-1.5 rounded-full bg-turquoise" aria-hidden="true" />
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        id={`${sectionId}-title`}
        variants={blurIn}
        className={clsx(
          'max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl',
          dark ? 'text-white' : 'text-ink',
        )}
      >
        {title}{' '}
        {titleAccent && <span className="accent">{titleAccent}</span>}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={clsx(
            'max-w-2xl text-lg leading-relaxed text-pretty',
            dark ? 'text-white/70' : 'text-ink-soft',
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
