import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from 'motion/react'
import { clsx } from 'clsx'
import { useT } from '@/i18n'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { PhoneFrame } from '@/components/phone/PhoneFrame'
import { ScreenCheckout } from '@/components/phone/ScreenCheckout'
import { ScreenQR } from '@/components/phone/ScreenQR'
import { ScreenSuccess } from '@/components/phone/ScreenSuccess'
import { ClayIcon } from '@/components/illustrations/ClayIcon'
import { CoinLira } from '@/components/illustrations/CoinLira'
import { BoltFast } from '@/components/illustrations/BoltFast'
import { QRTile } from '@/components/illustrations/QRTile'

/** Static fallback for prefers-reduced-motion: three phones side by side */
function StaticShowcase() {
  const t = useT()
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          sectionId="showcase"
          eyebrow={t.showcase.eyebrow}
          title={t.showcase.title}
          titleAccent={t.showcase.titleAccent}
        />
        <div className="grid gap-10 md:grid-cols-3">
          {t.showcase.phases.map((p, i) => (
            <div key={p.title} className="flex flex-col items-center text-center">
              <PhoneFrame width={220}>
                {i === 0 && <ScreenCheckout />}
                {i === 1 && <ScreenQR active={false} />}
                {i === 2 && <ScreenSuccess active />}
              </PhoneFrame>
              <h3 className="mt-6 text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-1 max-w-xs text-sm text-ink-soft">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PhoneShowcase() {
  const t = useT()
  const reduced = useReducedMotion()
  const runway = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState(0)

  const { scrollYProgress } = useScroll({
    target: runway,
    offset: ['start start', 'end end'],
  })

  /* Stable MotionValues driven by ONE progress listener.
     (useTransform instances proved fragile across phase re-renders.) */
  const s1Opacity = useMotionValue(1)
  const s1Y = useMotionValue(0)
  const s2Opacity = useMotionValue(0)
  const s2Y = useMotionValue(44)
  const s3Opacity = useMotionValue(0)
  const s3Scale = useMotionValue(0.96)
  const c1Opacity = useMotionValue(1)
  const c1Y = useMotionValue(0)
  const c2Opacity = useMotionValue(0)
  const c2Y = useMotionValue(24)
  const c3Opacity = useMotionValue(0)
  const c3Y = useMotionValue(24)
  const driftA = useMotionValue(70)
  const driftB = useMotionValue(-50)
  const driftC = useMotionValue(40)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    // piecewise-linear ramp helper
    const ramp = (stops: number[], outs: number[]) => {
      if (v <= stops[0]) return outs[0]
      for (let i = 1; i < stops.length; i++) {
        if (v <= stops[i]) {
          const f = (v - stops[i - 1]) / (stops[i] - stops[i - 1])
          return outs[i - 1] + f * (outs[i] - outs[i - 1])
        }
      }
      return outs[outs.length - 1]
    }

    // screen 1: visible 0 → .30, exits by .38
    s1Opacity.set(ramp([0, 0.3, 0.38], [1, 1, 0]))
    s1Y.set(ramp([0.3, 0.38], [0, -44]))
    // screen 2: enters .30–.38, rests, exits .62–.70
    s2Opacity.set(ramp([0.3, 0.38, 0.62, 0.7], [0, 1, 1, 0]))
    s2Y.set(ramp([0.3, 0.38, 0.62, 0.7], [44, 0, 0, -44]))
    // screen 3: enters .62–.70
    s3Opacity.set(ramp([0.62, 0.7], [0, 1]))
    s3Scale.set(ramp([0.62, 0.7], [0.96, 1]))
    // captions
    c1Opacity.set(ramp([0, 0.28, 0.36], [1, 1, 0]))
    c1Y.set(ramp([0.28, 0.36], [0, -24]))
    c2Opacity.set(ramp([0.3, 0.38, 0.6, 0.68], [0, 1, 1, 0]))
    c2Y.set(ramp([0.3, 0.38, 0.6, 0.68], [24, 0, 0, -24]))
    c3Opacity.set(ramp([0.64, 0.72], [0, 1]))
    c3Y.set(ramp([0.64, 0.72], [24, 0]))
    // ambient drift
    driftA.set(ramp([0, 1], [70, -70]))
    driftB.set(ramp([0, 1], [-50, 60]))
    driftC.set(ramp([0, 1], [40, -90]))

    const next = v < 0.34 ? 0 : v < 0.66 ? 1 : 2
    if (next !== phase) setPhase(next)
  })

  if (reduced) return <StaticShowcase />

  const captions = [
    { opacity: c1Opacity, y: c1Y },
    { opacity: c2Opacity, y: c2Y },
    { opacity: c3Opacity, y: c3Y },
  ]

  return (
    <section id="showcase" aria-labelledby="showcase-title">
      <div ref={runway} className="relative h-[380vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
          {/* ambient clay */}
          <motion.div aria-hidden="true" className="absolute top-[14%] left-[10%] hidden lg:block" style={{ y: driftA }}>
            <ClayIcon size={74} float duration={9} shadow={false}><CoinLira size={74} /></ClayIcon>
          </motion.div>
          <motion.div aria-hidden="true" className="absolute right-[8%] bottom-[16%] hidden lg:block" style={{ y: driftB }}>
            <ClayIcon size={88} float duration={11} delay={0.8} shadow={false}><QRTile size={88} /></ClayIcon>
          </motion.div>
          <motion.div aria-hidden="true" className="absolute top-[20%] right-[16%] hidden opacity-70 blur-[1px] lg:block" style={{ y: driftC }}>
            <ClayIcon size={56} float duration={10} delay={1.4} shadow={false}><BoltFast size={56} /></ClayIcon>
          </motion.div>

          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <SectionHeading
              sectionId="showcase"
              eyebrow={t.showcase.eyebrow}
              title={t.showcase.title}
              titleAccent={t.showcase.titleAccent}
              className="mb-6 sm:mb-8 lg:mb-10"
            />

            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
              {/* desktop captions — left column */}
              <div className="relative hidden h-44 lg:block">
                {t.showcase.phases.map((p, i) => (
                  <motion.div
                    key={p.title}
                    className="absolute inset-0 flex flex-col justify-center"
                    style={captions[i]}
                  >
                    <span className="mb-3 font-mono text-sm font-bold text-teal">
                      0{i + 1} / 03
                    </span>
                    <h3 className="text-2xl font-extrabold text-ink xl:text-3xl">{p.title}</h3>
                    <p className="mt-2.5 max-w-sm leading-relaxed text-ink-soft">{p.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* phone */}
              <div className="mx-auto">
                <PhoneFrame width={272} className="sm:[&]:w-[290px]">
                  <motion.div className="absolute inset-0" style={{ opacity: s1Opacity, y: s1Y }}>
                    <ScreenCheckout />
                  </motion.div>
                  <motion.div className="absolute inset-0" style={{ opacity: s2Opacity, y: s2Y }}>
                    <ScreenQR active={phase === 1} />
                  </motion.div>
                  <motion.div className="absolute inset-0" style={{ opacity: s3Opacity, scale: s3Scale }}>
                    <ScreenSuccess active={phase === 2} />
                  </motion.div>
                </PhoneFrame>
              </div>

              {/* right rail: phase indicator */}
              <div className="hidden flex-col items-start gap-3 pl-8 lg:flex">
                {t.showcase.phases.map((p, i) => (
                  <div key={p.title} className="flex items-center gap-3">
                    <span
                      className={clsx(
                        'h-10 w-1.5 rounded-full transition-colors duration-500',
                        phase === i ? 'bg-turquoise' : 'bg-ink/10',
                      )}
                    />
                    <span
                      className={clsx(
                        'text-sm font-bold transition-colors duration-500',
                        phase === i ? 'text-ink' : 'text-ink/35',
                      )}
                    >
                      {p.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* mobile caption */}
            <div className="mt-7 h-20 text-center lg:hidden" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3 className="text-lg font-extrabold text-ink">
                    {t.showcase.phases[phase].title}
                  </h3>
                  <p className="mx-auto mt-1 max-w-sm text-sm text-ink-soft">
                    {t.showcase.phases[phase].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
