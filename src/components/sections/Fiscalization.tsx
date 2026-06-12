import { useRef } from 'react'
import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { clsx } from 'clsx'
import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Stagger, StaggerItem } from '@/components/primitives/Reveal'
import { Badge } from '@/components/primitives/Badge'
import { useStableTransform, ramp } from '@/lib/useStableTransform'
import { QRCodeSVG } from '@/components/illustrations/QRCodeSVG'
import { Logo } from '@/components/Logo'

function ReceiptLine({ children, index, show }: { children: React.ReactNode; index: number; show: boolean }) {
  return (
    <div
      className={clsx('transition-all duration-500', show ? 'opacity-100' : 'translate-y-1 opacity-0')}
      style={{ transitionDelay: `${index * 90 + 200}ms` }}
    >
      {children}
    </div>
  )
}

export function Fiscalization() {
  const t = useT()
  const sectionRef = useRef<HTMLDivElement>(null)
  const receiptRef = useRef<HTMLDivElement>(null)
  const linesInView = useInView(receiptRef, { once: true, margin: '-15% 0px' })

  // receipt rises out of the slab, scrubbed to scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 42%'],
  })
  const rise = useSpring(useStableTransform(scrollYProgress, ramp([0, 1], [320, 0])), {
    stiffness: 90,
    damping: 22,
  })

  const r = t.fiscal.receipt

  return (
    <Section id="fiscal" className="py-20 sm:py-28">
      <div ref={sectionRef} className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            sectionId="fiscal"
            eyebrow={t.fiscal.eyebrow}
            title={t.fiscal.title}
            titleAccent={t.fiscal.titleAccent}
            subtitle={t.fiscal.subtitle}
            align="left"
            className="mb-8 sm:mb-10"
          />
          <Stagger className="flex flex-wrap gap-3" stagger={0.12}>
            {t.fiscal.badges.map((b) => (
              <StaggerItem key={b}>
                <Badge className="px-5 py-2.5 text-base">
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2.5 7.5l3 3L11.5 4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {b}
                </Badge>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* POS + rising receipt */}
        <div className="mx-auto w-[330px]">
          {/* receipt window */}
          <div className="relative h-[370px] overflow-hidden px-7">
            <motion.div ref={receiptRef} className="absolute inset-x-7 bottom-0" style={{ y: rise }}>
              <div
                className="bg-white px-5 pt-5 pb-7 font-mono text-[11px] leading-relaxed text-ink shadow-clay"
                style={{
                  borderRadius: '14px 14px 0 0',
                  clipPath:
                    'polygon(0 0, 100% 0, 100% calc(100% - 9px), 95% 100%, 90% calc(100% - 9px), 85% 100%, 80% calc(100% - 9px), 75% 100%, 70% calc(100% - 9px), 65% 100%, 60% calc(100% - 9px), 55% 100%, 50% calc(100% - 9px), 45% 100%, 40% calc(100% - 9px), 35% 100%, 30% calc(100% - 9px), 25% 100%, 20% calc(100% - 9px), 15% 100%, 10% calc(100% - 9px), 5% 100%, 0 calc(100% - 9px))',
                }}
              >
                <ReceiptLine index={0} show={linesInView}>
                  <div className="text-center">
                    <p className="text-[15px] font-black tracking-[0.25em]">{r.title}</p>
                    <p className="mt-0.5 text-[10px] text-ink-soft">{r.merchant}</p>
                  </div>
                </ReceiptLine>

                <div className="my-3 border-t border-dashed border-ink/25" />

                {r.items.map((item, i) => (
                  <ReceiptLine key={item.name} index={1 + i} show={linesInView}>
                    <div className="flex justify-between gap-3">
                      <span>{item.name}</span>
                      <span className="tnum">{item.amount}</span>
                    </div>
                  </ReceiptLine>
                ))}

                <div className="my-3 border-t border-dashed border-ink/25" />

                <ReceiptLine index={3} show={linesInView}>
                  <div className="flex justify-between text-ink-soft">
                    <span>{r.subtotal}</span>
                    <span className="tnum">{r.subtotalValue}</span>
                  </div>
                </ReceiptLine>
                <ReceiptLine index={4} show={linesInView}>
                  <div className="mt-1 flex justify-between text-ink-soft">
                    <span>{r.tax}</span>
                    <span className="tnum">{r.taxValue}</span>
                  </div>
                </ReceiptLine>
                <ReceiptLine index={5} show={linesInView}>
                  <div className="mt-1.5 flex justify-between text-[13px] font-extrabold">
                    <span>{r.total}</span>
                    <span className="tnum">{r.totalValue}</span>
                  </div>
                </ReceiptLine>

                <ReceiptLine index={6} show={linesInView}>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <QRCodeSVG size={52} animated={false} seed={3} />
                    <p className="max-w-[140px] text-[9px] leading-snug text-teal">{r.footer}</p>
                  </div>
                </ReceiptLine>
              </div>
            </motion.div>
          </div>

          {/* POS slab */}
          <div className="dark-section grain relative z-10 -mt-1 rounded-card-lg bg-ink p-5 shadow-clay-lg">
            {/* slot */}
            <div className="mx-auto h-2 w-56 rounded-full bg-[#06101C] shadow-[inset_0_2px_4px_rgb(0_0_0/0.8)]" />
            <div className="mt-4 flex items-center justify-between px-2">
              <Logo size="sm" dark />
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-white/50">
                <span className="size-1.5 animate-pulse rounded-full bg-turquoise-bright" />
                GİB bağlantısı aktif
              </span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
