import { motion } from 'motion/react'
import { Logo } from '@/components/Logo'

const confetti = [
  { x: '14%', y: '20%', c: '#00D2BB', d: 0.15, s: 7 },
  { x: '82%', y: '16%', c: '#F5C97B', d: 0.28, s: 6 },
  { x: '24%', y: '38%', c: '#F5C97B', d: 0.4, s: 5 },
  { x: '76%', y: '40%', c: '#00B4A0', d: 0.2, s: 8 },
  { x: '10%', y: '55%', c: '#BFEAE4', d: 0.34, s: 6 },
  { x: '88%', y: '58%', c: '#0E7C7B', d: 0.46, s: 5 },
]

/** Phone screen 3 — FAST settlement success */
export function ScreenSuccess({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-full flex-col bg-mist px-4 pt-12 pb-4">
      <div className="mb-2 flex items-center justify-between">
        <Logo size="sm" />
        <span className="font-mono text-[9px] font-bold text-ink-soft">23:47 • Pazar</span>
      </div>

      {/* confetti dots */}
      {confetti.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="absolute rounded-full"
          style={{ left: p.x, top: p.y, width: p.s, height: p.s, background: p.c }}
          initial={{ opacity: 0, scale: 0, y: 6 }}
          animate={active ? { opacity: [0, 1, 0.9], scale: [0, 1.25, 1], y: [8, -7, -3] } : { opacity: 0, scale: 0, y: 6 }}
          transition={{ duration: 0.9, delay: p.d, ease: 'easeOut' }}
        />
      ))}

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.span
          className="grid size-20 place-items-center rounded-full bg-turquoise shadow-clay"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={active ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 15 }}
        >
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
            <motion.path
              d="M9 19.5l7 7L29 13"
              stroke="#0E1B2C"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={active ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
            />
          </svg>
        </motion.span>

        <p className="mt-4 text-[15px] font-extrabold text-ink">Ödeme Alındı</p>
        <p className="mt-1 font-mono text-[26px] font-bold tracking-tight text-teal">₺860,00</p>

        <span className="mt-2.5 flex items-center gap-1.5 rounded-full bg-aqua px-2.5 py-1 text-[9px] font-bold text-teal-deep">
          <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M7 1 2.5 7H6l-1 4L9.5 5H6l1-4z" fill="currentColor" />
          </svg>
          FAST — saniyeler içinde hesabında
        </span>
      </div>

      <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 shadow-clay-sm">
        <span className="text-[10px] font-semibold text-ink">e-Arşiv Fatura</span>
        <span className="flex items-center gap-1 text-[9px] font-bold text-teal">
          GİB’e iletildi
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1.5 5.5l2.5 2.5L8.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      </div>
    </div>
  )
}
