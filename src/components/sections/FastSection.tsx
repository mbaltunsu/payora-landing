import { useRef } from 'react'
import { useInView } from 'motion/react'
import { clsx } from 'clsx'
import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/primitives/Reveal'
import { Counter } from '@/components/primitives/Counter'
import { CoinLira } from '@/components/illustrations/CoinLira'

const ARC = 'M 56 152 C 140 28, 260 28, 344 152'

function MiniPhone({ label, receiving }: { label: string; receiving?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-32 w-[72px] rounded-2xl bg-ink-2 ring-1 ring-white/15">
        <div className="absolute inset-[5px] rounded-xl bg-[#0B1524] p-1.5">
          <div className={clsx('mx-auto mt-3 grid size-8 place-items-center rounded-full', receiving ? 'bg-turquoise' : 'bg-white/10')}>
            {receiving ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7.5l2.5 2.5L11 4.5" stroke="#0E1B2C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M7 1 2.5 7H6l-1 4L9.5 5H6l1-4z" fill="#00D2BB" />
              </svg>
            )}
          </div>
          <div className="mx-auto mt-2.5 h-1.5 w-9 rounded-full bg-white/15" />
          <div className="mx-auto mt-1.5 h-1.5 w-6 rounded-full bg-white/10" />
        </div>
        <div className="absolute top-[7px] left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-white/20" />
      </div>
      <span className="text-xs font-semibold text-white/60">{label}</span>
    </div>
  )
}

export function FastSection() {
  const t = useT()
  const vizRef = useRef<HTMLDivElement>(null)
  const inView = useInView(vizRef, { margin: '-60px 0px' })
  const playState = inView ? 'running' : 'paused'

  return (
    <Section id="fast" className="py-20 sm:py-28" width="wide" dark>
      <div className="grain relative overflow-hidden rounded-card-xl bg-ink px-6 py-14 shadow-clay-lg sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute -top-40 right-0 size-[30rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgb(0 210 187 / 0.16), transparent 65%)' }}
        />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              sectionId="fast"
              eyebrow={t.fast.eyebrow}
              title={t.fast.title}
              titleAccent={t.fast.titleAccent}
              subtitle={t.fast.subtitle}
              align="left"
              dark
              className="mb-8 sm:mb-10"
            />

            <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.14}>
              <StaggerItem>
                <div className="h-full rounded-card border border-white/10 bg-white/[0.05] p-5">
                  <h3 className="mb-3 text-sm font-bold text-white/50">{t.fast.compare.eft.title}</h3>
                  <ul className="flex flex-col gap-2.5">
                    {t.fast.compare.eft.rows.map((r) => (
                      <li key={r} className="flex items-center gap-2 text-sm text-white/55">
                        <svg className="shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="#F08A72" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="h-full rounded-card border border-turquoise/35 bg-turquoise/10 p-5">
                  <h3 className="mb-3 text-sm font-bold text-turquoise-bright">{t.fast.compare.fast.title}</h3>
                  <ul className="flex flex-col gap-2.5">
                    {t.fast.compare.fast.rows.map((r) => (
                      <li key={r} className="flex items-center gap-2 text-sm font-medium text-white/85">
                        <svg className="shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M2.5 7.5l3 3L11.5 4" stroke="#00D2BB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            </Stagger>
          </div>

          {/* viz — fixed 400×230 canvas, scaled responsively */}
          <Reveal className="flex justify-center">
            <div className="h-[184px] w-[320px] sm:h-[230px] sm:w-[400px]">
              <div ref={vizRef} className="relative h-[230px] w-[400px] origin-top-left scale-80 sm:scale-100">
              {/* timer pill */}
              <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 text-center">
                <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 backdrop-blur-sm">
                  <span className="font-mono text-2xl font-bold text-turquoise-bright">
                    <Counter value={3} prefix="<" suffix=" sn" duration={1.2} />
                  </span>
                </div>
                <span className="mt-1.5 block text-[11px] font-medium text-white/50">
                  {t.fast.timerLabel}
                </span>
              </div>

              {/* arc + flowing dashes */}
              <svg className="absolute inset-0" viewBox="0 0 400 230" fill="none" aria-hidden="true">
                <path d={ARC} stroke="rgb(255 255 255 / 0.12)" strokeWidth="3" strokeLinecap="round" />
                <path
                  d={ARC}
                  stroke="#00D2BB"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="10 14"
                  style={{ animation: 'dash-flow 1.1s linear infinite', animationPlayState: playState }}
                />
              </svg>

              {/* traveling coins */}
              {[0, 1.3].map((delay) => (
                <div
                  key={delay}
                  aria-hidden="true"
                  className="absolute"
                  style={{
                    offsetPath: `path('${ARC}')`,
                    animation: `travel 2.6s linear infinite`,
                    animationDelay: `${delay}s`,
                    animationPlayState: playState,
                    opacity: delay ? 0.85 : 1,
                  }}
                >
                  <CoinLira size={30} />
                </div>
              ))}

              {/* phones */}
              <div className="absolute bottom-0 left-3">
                <MiniPhone label={t.fast.senderLabel} />
              </div>
              <div className="absolute right-3 bottom-0">
                <MiniPhone label={t.fast.receiverLabel} receiving />
              </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
