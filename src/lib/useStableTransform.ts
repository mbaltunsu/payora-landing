import { useMotionValue, useMotionValueEvent } from 'motion/react'
import type { MotionValue } from 'motion/react'

/**
 * Scroll-linked mapping that survives re-renders.
 * (useTransform instances proved fragile when the owning component re-renders
 * mid-scroll — see PhoneShowcase; this binds one stable MotionValue instead.)
 */
export function useStableTransform(
  source: MotionValue<number>,
  fn: (v: number) => number,
): MotionValue<number> {
  const mv = useMotionValue(fn(source.get()))
  useMotionValueEvent(source, 'change', (v) => mv.set(fn(v)))
  return mv
}

/** Piecewise-linear ramp factory: ramp([0,.5,1],[0,100,0]) */
export function ramp(stops: number[], outs: number[]) {
  return (v: number) => {
    if (v <= stops[0]) return outs[0]
    for (let i = 1; i < stops.length; i++) {
      if (v <= stops[i]) {
        const f = (v - stops[i - 1]) / (stops[i] - stops[i - 1])
        return outs[i - 1] + f * (outs[i] - outs[i - 1])
      }
    }
    return outs[outs.length - 1]
  }
}
