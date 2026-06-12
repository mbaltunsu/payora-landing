import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'
import { useLocale } from '@/i18n'
import { formatNumber } from '@/lib/format'
import { useReducedMotion } from '@/lib/useReducedMotion'

/**
 * Count-up number. Writes textContent via ref — zero re-renders.
 * Wrapper carries the final value for screen readers.
 */
export function Counter({
  value,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className,
}: {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const wrapRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(wrapRef, { once: true, margin: '-40px 0px' })
  const reduced = useReducedMotion()
  const { locale } = useLocale()
  const decimals = value % 1 === 0 ? 0 : 2

  useEffect(() => {
    const el = spanRef.current
    if (!el || !inView) return
    if (reduced) {
      el.textContent = formatNumber(value, locale)
      return
    }
    const controls = animate(0, value, {
      duration,
      ease: 'circOut',
      onUpdate: (v) => {
        el.textContent = formatNumber(decimals ? Number(v.toFixed(2)) : Math.round(v), locale)
      },
    })
    return () => controls.stop()
  }, [inView, value, duration, reduced, locale, decimals])

  return (
    <span
      ref={wrapRef}
      className={className}
      aria-label={`${prefix}${formatNumber(value, locale)}${suffix}`}
    >
      <span aria-hidden="true" className="tnum">
        {prefix}
        <span ref={spanRef}>0</span>
        {suffix}
      </span>
    </span>
  )
}
