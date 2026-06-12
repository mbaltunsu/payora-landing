import { clsx } from 'clsx'
import { Logo } from '@/components/Logo'
import { QRCodeSVG } from '@/components/illustrations/QRCodeSVG'

const bankDots = [
  { initial: 'Z', tint: '#C62828' },
  { initial: 'İ', tint: '#1A4B8E' },
  { initial: 'G', tint: '#00854A' },
  { initial: 'A', tint: '#D32F2F' },
  { initial: 'Y', tint: '#1B2E6B' },
]

/** Phone screen 2 — TR Karekod with scan beam */
export function ScreenQR({ active }: { active: boolean }) {
  return (
    <div className="flex h-full flex-col bg-mist px-4 pt-12 pb-4">
      <div className="mb-3 flex items-center justify-between">
        <Logo size="sm" />
        <span className="rounded-full bg-aqua px-2 py-0.5 text-[9px] font-bold text-teal-deep">
          TR Karekod
        </span>
      </div>

      <div className="rounded-2xl bg-white p-3.5 text-center shadow-clay-sm">
        <p className="text-[10px] font-medium text-ink-soft">Kasap Osman — Masa 4</p>
        <p className="mt-0.5 font-mono text-[22px] font-bold tracking-tight text-ink">₺860,00</p>
      </div>

      {/* QR + scan beam */}
      <div className="relative mx-auto mt-3.5 w-fit overflow-hidden rounded-2xl bg-white p-3 shadow-clay-sm">
        <QRCodeSVG size={172} animated={false} seed={12} />
        <div
          aria-hidden="true"
          className={clsx('pointer-events-none absolute inset-x-2 top-1/2 h-14 -translate-y-1/2', !active && 'opacity-0')}
        >
          <div
            className={clsx('h-full w-full', active && 'animate-scan')}
            style={{
              background:
                'linear-gradient(to bottom, transparent, rgb(0 210 187 / 0.28) 45%, rgb(0 210 187 / 0.55) 50%, rgb(0 210 187 / 0.28) 55%, transparent)',
            }}
          />
        </div>
        {/* corner brackets */}
        <svg className="pointer-events-none absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[
            'M8 20V12a4 4 0 0 1 4-4h8',
            'M80 8h8a4 4 0 0 1 4 4v8',
            'M92 80v8a4 4 0 0 1-4 4h-8',
            'M20 92h-8a4 4 0 0 1-4-4v-8',
          ].map((d) => (
            <path key={d} d={d} stroke="#00B4A0" strokeWidth="2.5" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      </div>

      <p className="mt-2.5 text-center text-[10px] font-semibold text-ink-soft">
        Bankanın uygulamasıyla okut
      </p>

      <div className="mt-auto flex items-center justify-center gap-1.5 pb-1">
        {bankDots.map((b) => (
          <span
            key={b.initial}
            className="grid size-6 place-items-center rounded-full text-[8px] font-black text-white"
            style={{ background: b.tint }}
          >
            {b.initial}
          </span>
        ))}
        <span className="grid size-6 place-items-center rounded-full bg-white text-[8px] font-black text-ink-soft">
          +13
        </span>
      </div>
    </div>
  )
}
