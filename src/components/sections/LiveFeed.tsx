import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { useT } from '@/i18n'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Reveal } from '@/components/primitives/Reveal'
import { Counter } from '@/components/primitives/Counter'
import { makeTxStream } from '@/data/transactions'
import type { FeedTx } from '@/data/transactions'

function MethodChip({ method }: { method: FeedTx['method'] }) {
  if (method === 'fast') {
    return (
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-turquoise">
        <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M7 1 2.5 7H6l-1 4L9.5 5H6l1-4z" fill="#0E1B2C" />
        </svg>
      </span>
    )
  }
  if (method === 'qr') {
    return (
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M1 1h5v5H1zM8 1h5v5H8zM1 8h5v5H1z" stroke="#00D2BB" strokeWidth="1.6" />
          <path d="M8 8h2v2H8zM11 11h2v2h-2z" fill="#00D2BB" />
        </svg>
      </span>
    )
  }
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sand">
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
        <rect x="1.5" y="3" width="12" height="9" rx="2" stroke="#7A4D0B" strokeWidth="1.6" />
        <path d="M1.5 6h12" stroke="#7A4D0B" strokeWidth="1.6" />
      </svg>
    </span>
  )
}

export function LiveFeed() {
  const t = useT()
  const reduced = useReducedMotion()
  const feedRef = useRef<HTMLDivElement>(null)
  const inView = useInView(feedRef, { margin: '-80px 0px' })
  const next = useMemo(() => makeTxStream(42), [])
  const [items, setItems] = useState<FeedTx[]>(() => [next(), next(), next()])

  useEffect(() => {
    if (!inView || reduced) return
    const tick = () => {
      if (document.visibilityState === 'visible') {
        setItems((prev) => [next(), ...prev].slice(0, 4))
      }
    }
    const interval = setInterval(tick, 2300)
    return () => clearInterval(interval)
  }, [inView, reduced, next])

  const methodLabel = { fast: t.feed.methods.fast, qr: t.feed.methods.qr, card: t.feed.methods.card }

  return (
    <Section id="feed" className="py-20 sm:py-28">
      <SectionHeading
        sectionId="feed"
        eyebrow={t.feed.eyebrow}
        title={t.feed.title}
        titleAccent={t.feed.titleAccent}
        subtitle={t.feed.subtitle}
      />

      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* counters */}
        <Reveal>
          <dl className="grid grid-cols-2 gap-5">
            {t.feed.counters.map((cItem) => (
              <div key={cItem.label} className="rounded-card-lg bg-white p-6 shadow-clay-sm">
                <dd className="text-3xl font-extrabold text-teal sm:text-4xl">
                  <Counter
                    value={cItem.value}
                    prefix={'prefix' in cItem ? cItem.prefix : ''}
                    suffix={cItem.suffix}
                  />
                </dd>
                <dt className="mt-1 text-sm font-medium text-ink-soft">{cItem.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* live toasts */}
        <div ref={feedRef} aria-hidden="true" className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-x-6 -top-10 bottom-0 -z-10 rounded-card-xl bg-gradient-to-b from-aqua-2 to-transparent" />
          <div className="flex min-h-[330px] flex-col gap-3 pt-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  layout
                  initial={{ opacity: 0, y: -34, scale: 0.95 }}
                  animate={{ opacity: 1 - i * 0.18, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="flex items-center gap-3.5 rounded-card bg-white p-4 shadow-clay-sm"
                >
                  <MethodChip method={tx.method} />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-ink">{tx.city}</p>
                    <p className="text-xs text-ink-soft">{methodLabel[tx.method]}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-bold text-ink">{tx.amount}</p>
                    <p className="flex items-center justify-end gap-1 text-[10px] font-semibold text-teal">
                      <span className="size-1.5 rounded-full bg-turquoise" />
                      şimdi
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  )
}
