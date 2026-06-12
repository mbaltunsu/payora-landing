import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Reveal } from '@/components/primitives/Reveal'
import { Counter } from '@/components/primitives/Counter'
import { Logo } from '@/components/Logo'
import { CoinLira } from '@/components/illustrations/CoinLira'

const PATHS = [
  'M 132 64 C 230 64, 240 64, 322 64',
  'M 132 64 C 235 64, 215 180, 322 180',
  'M 132 64 C 240 64, 205 296, 322 296',
]

const segColors = ['bg-turquoise', 'bg-sand', 'bg-ink/25']

export function Payouts() {
  const t = useT()
  const vizRef = useRef<HTMLDivElement>(null)
  const inView = useInView(vizRef, { once: true, margin: '-100px 0px' })
  const flowing = useInView(vizRef, { margin: '-60px 0px' })

  return (
    <Section id="payouts" className="py-20 sm:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            sectionId="payouts"
            eyebrow={t.payouts.eyebrow}
            title={t.payouts.title}
            titleAccent={t.payouts.titleAccent}
            subtitle={t.payouts.subtitle}
            align="left"
            className="mb-8 sm:mb-10"
          />

          {/* split bar */}
          <Reveal>
            <div className="rounded-card-lg bg-white p-6 shadow-clay-sm">
              <p className="mb-4 text-sm font-bold text-ink-soft">{t.payouts.splitLabel}</p>
              <div className="flex h-12 w-full gap-1.5 overflow-hidden">
                {t.payouts.splits.map((s, i) => (
                  <motion.div
                    key={s.label}
                    className={`${segColors[i]} h-full rounded-xl`}
                    style={{ width: `${s.pct}%`, transformOrigin: 'left center' }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-60px 0px' }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.18, ease: [0.25, 1, 0.5, 1] }}
                  />
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {t.payouts.splits.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-2.5 text-sm">
                    <span className={`${segColors[i]} size-3 rounded-md`} aria-hidden="true" />
                    <span className="flex-1 text-ink-soft">{s.label}</span>
                    <span className="font-mono font-bold text-ink">
                      <Counter value={s.pct} suffix="%" duration={1.2} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* flow diagram — fixed 480×360 canvas, scaled responsively */}
        <Reveal className="flex justify-center">
          <div className="h-[260px] w-[346px] sm:h-[324px] sm:w-[432px] lg:h-[360px] lg:w-[480px]">
            <div ref={vizRef} className="relative h-[360px] w-[480px] origin-top-left scale-[0.72] sm:scale-90 lg:scale-100">
            {/* connectors */}
            <svg className="absolute inset-0" viewBox="0 0 480 360" fill="none" aria-hidden="true">
              {PATHS.map((d, i) => (
                <g key={d}>
                  <motion.path
                    d={d}
                    stroke="#74BFB4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ duration: 1, delay: 0.3 + i * 0.22, ease: 'easeInOut' }}
                  />
                  <path
                    d={d}
                    stroke="#00B4A0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="6 18"
                    opacity={inView ? 0.9 : 0}
                    style={{
                      animation: 'dash-flow 1.4s linear infinite',
                      animationPlayState: flowing ? 'running' : 'paused',
                      transition: 'opacity .5s 1.4s',
                    }}
                  />
                </g>
              ))}
            </svg>

            {/* traveling coins */}
            {inView &&
              PATHS.map((d, i) => (
                <div
                  key={d}
                  aria-hidden="true"
                  className="absolute"
                  style={{
                    offsetPath: `path('${d}')`,
                    animation: 'travel 2.8s linear infinite',
                    animationDelay: `${1.5 + i * 0.5}s`,
                    animationPlayState: flowing ? 'running' : 'paused',
                    offsetDistance: '0%',
                  }}
                >
                  <CoinLira size={26} />
                </div>
              ))}

            {/* platform node */}
            <motion.div
              className="absolute top-3 left-0 w-44 rounded-card bg-ink p-4 shadow-clay"
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            >
              <Logo size="sm" dark />
              <p className="mt-2 text-xs font-semibold text-white/60">{t.payouts.nodes.platform}</p>
              <p className="font-mono text-lg font-bold text-white">₺1.000,00</p>
            </motion.div>

            {/* seller nodes */}
            {t.payouts.nodes.sellers.map((s, i) => (
              <motion.div
                key={s}
                className="absolute right-0 w-40 rounded-card bg-white p-3.5 shadow-clay-sm"
                style={{ top: 28 + i * 116 }}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 + i * 0.22, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="grid size-7 place-items-center rounded-full text-[10px] font-black text-white"
                    style={{ background: ['#0E7C7B', '#E8A94D', '#15273C'][i] }}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <p className="font-mono text-[10px] leading-tight font-semibold text-ink-soft">{s}</p>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-ink">
                    ₺{[850, 100, 50][i] === 850 ? '850,00' : [850, 100, 50][i] === 100 ? '100,00' : '50,00'}
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-aqua px-1.5 py-0.5 text-[9px] font-bold text-teal-deep">
                    FAST
                  </span>
                </div>
              </motion.div>
            ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
