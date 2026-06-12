import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import type { ReactNode } from 'react'
import { useLocale } from '@/i18n'
import { useMouseParallax } from '@/lib/useMouseParallax'
import { EASE_OUT } from '@/lib/motion'
import { Button } from '@/components/primitives/Button'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { Counter } from '@/components/primitives/Counter'
import { GradientMesh } from '@/components/illustrations/GradientMesh'
import { ClayIcon } from '@/components/illustrations/ClayIcon'
import { CoinLira } from '@/components/illustrations/CoinLira'
import { PayCard } from '@/components/illustrations/PayCard'
import { QRTile } from '@/components/illustrations/QRTile'
import { BoltFast } from '@/components/illustrations/BoltFast'
import { PhoneClay } from '@/components/illustrations/PhoneClay'

/** depth-composed floater: scroll drift ▸ spring-lagged mouse ▸ idle float */
function Floater({
  children,
  progress,
  mx,
  my,
  depth,
  scrollFactor,
  className,
  delay = 0,
}: {
  children: ReactNode
  progress: MotionValue<number>
  mx: MotionValue<number>
  my: MotionValue<number>
  depth: number
  scrollFactor: number
  className: string
  delay?: number
}) {
  const scrollY = useTransform(progress, [0, 1], [0, 220 * scrollFactor])
  const mouseX = useTransform(mx, (v) => v * depth)
  const mouseY = useTransform(my, (v) => v * depth)
  return (
    <motion.div className={className} style={{ y: scrollY }} aria-hidden="true">
      <motion.div style={{ x: mouseX, y: mouseY }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 17, delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const { t, locale } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const { mx, my } = useMouseParallax(ref)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const fl = { progress: scrollYProgress, mx, my }

  const titleWords = [
    ...t.hero.titleA.split(' ').map((w) => ({ w, accent: false })),
    ...t.hero.titleAccent.split(' ').map((w) => ({ w, accent: true })),
  ]

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-20"
    >
      <GradientMesh className="z-0" />

      {/* ── far layer ── */}
      <Floater {...fl} depth={12} scrollFactor={0.14} delay={1.15}
        className="absolute top-[16%] left-[7%] z-10 opacity-80 blur-[1.5px]">
        <ClayIcon size={64} float duration={10} shadow={false}><CoinLira size={64} /></ClayIcon>
      </Floater>
      <Floater {...fl} depth={10} scrollFactor={0.12} delay={1.3}
        className="absolute top-[14%] right-[10%] z-10 opacity-75 blur-[1.5px]">
        <ClayIcon size={56} float duration={11} delay={1.2} shadow={false}><BoltFast size={56} /></ClayIcon>
      </Floater>
      <Floater {...fl} depth={14} scrollFactor={0.16} delay={1.4}
        className="absolute bottom-[30%] left-[14%] z-10 hidden opacity-80 blur-[1px] md:block">
        <ClayIcon size={60} float duration={9} delay={0.6} shadow={false}><QRTile size={60} /></ClayIcon>
      </Floater>
      <Floater {...fl} depth={11} scrollFactor={0.13} delay={1.5}
        className="absolute right-[22%] bottom-[18%] z-10 hidden opacity-70 blur-[2px] lg:block">
        <ClayIcon size={48} float duration={12} delay={2} shadow={false}><CoinLira size={48} /></ClayIcon>
      </Floater>

      {/* ── near layer ── */}
      <Floater {...fl} depth={30} scrollFactor={0.42} delay={0.85}
        className="absolute top-[24%] right-[4%] z-30 hidden md:block lg:right-[9%]">
        <ClayIcon size={170} float duration={7} delay={0.3}><PayCard size={170} /></ClayIcon>
      </Floater>
      <Floater {...fl} depth={26} scrollFactor={0.38} delay={1}
        className="absolute bottom-[16%] left-[4%] z-30 hidden md:block lg:left-[9%]">
        <ClayIcon size={140} float duration={8} delay={1}><PhoneClay size={140} /></ClayIcon>
      </Floater>
      <Floater {...fl} depth={22} scrollFactor={0.3} delay={1.1}
        className="absolute top-[58%] right-[15%] z-30 hidden xl:block">
        <ClayIcon size={84} float duration={8} delay={1.6}><QRTile size={84} /></ClayIcon>
      </Floater>

      {/* ── content ── */}
      <div className="relative z-20 flex max-w-4xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/70 bg-white/60 py-2 pr-5 pl-2.5 text-sm font-semibold text-ink-soft shadow-clay-sm backdrop-blur-md"
        >
          <span className="relative flex size-5 items-center justify-center" aria-hidden="true">
            <span className="absolute size-full animate-pulse-ring rounded-full bg-turquoise" />
            <span className="relative size-2.5 rounded-full bg-turquoise" />
          </span>
          {t.hero.badge}
        </motion.span>

        <h1
          id="hero-title"
          key={locale}
          className="text-[2.75rem] leading-[1.04] font-black tracking-tight text-balance text-ink sm:text-6xl lg:text-7xl"
        >
          {titleWords.map(({ w, accent }, i) => (
            <motion.span
              key={`${w}-${i}`}
              className={accent ? 'accent inline-block' : 'inline-block'}
              initial={{ opacity: 0, y: 34, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.22 + i * 0.07 }}
            >
              {w}
              {i < titleWords.length - 1 ? ' ' : ''}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.62 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-ink-soft sm:text-xl"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.75 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton>
            <Button href="#apply" size="lg">
              {t.hero.ctaPrimary}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
          </MagneticButton>
          <MagneticButton strength={6}>
            <Button href="#developers" variant="ghost" size="lg">
              {t.hero.ctaSecondary}
            </Button>
          </MagneticButton>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.9 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14"
        >
          {t.hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <dd className="text-3xl font-extrabold text-ink sm:text-4xl">
                <Counter
                  value={s.value}
                  prefix={'prefix' in s ? s.prefix : ''}
                  suffix={s.suffix}
                />
              </dd>
              <dt className="text-sm font-medium text-ink-soft">{s.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#banks"
        aria-label="Aşağı kaydır"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 sm:block"
      >
        <span className="flex h-12 w-7 items-start justify-center rounded-full border-2 border-ink/20 p-1.5">
          <motion.span
            className="block size-1.5 rounded-full bg-teal"
            animate={{ y: [0, 16, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}
