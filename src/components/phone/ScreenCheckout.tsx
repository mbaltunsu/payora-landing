import { clsx } from 'clsx'
import { Logo } from '@/components/Logo'

const cards = [
  { bank: 'Ziraat', last4: '4421', tint: '#C62828', active: true },
  { bank: 'İş Bankası', last4: '8210', tint: '#1A4B8E', active: false },
]

/** Phone screen 1 — one-screen checkout */
export function ScreenCheckout() {
  return (
    <div className="flex h-full flex-col bg-mist px-4 pt-12 pb-4">
      {/* header */}
      <div className="mb-3 flex items-center justify-between">
        <Logo size="sm" />
        <span className="flex items-center gap-1 rounded-full bg-aqua px-2 py-0.5 text-[9px] font-bold text-teal-deep">
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <rect x="1" y="3.2" width="6" height="4" rx="1" fill="currentColor" />
            <path d="M2.5 3V2.4a1.5 1.5 0 0 1 3 0V3" stroke="currentColor" strokeWidth="1" fill="none" />
          </svg>
          3D Secure
        </span>
      </div>

      {/* merchant + amount */}
      <div className="rounded-2xl bg-white p-3.5 shadow-clay-sm">
        <p className="text-[10px] font-medium text-ink-soft">Lina Kozmetik</p>
        <p className="mt-0.5 font-mono text-[22px] font-bold tracking-tight text-ink">₺1.247,50</p>
      </div>

      {/* saved methods */}
      <div className="mt-2.5 flex flex-col gap-1.5">
        {cards.map((c) => (
          <div
            key={c.last4}
            className={clsx(
              'flex items-center gap-2.5 rounded-xl border bg-white px-3 py-2.5',
              c.active ? 'border-turquoise shadow-clay-sm' : 'border-transparent opacity-75',
            )}
          >
            <span
              className="grid size-7 shrink-0 place-items-center rounded-lg text-[8px] font-black text-white"
              style={{ background: c.tint }}
            >
              {c.bank.slice(0, 1)}
            </span>
            <span className="flex-1">
              <span className="block text-[11px] font-bold text-ink">{c.bank}</span>
              <span className="block font-mono text-[9px] text-ink-soft">•••• {c.last4}</span>
            </span>
            <span
              className={clsx(
                'grid size-4 place-items-center rounded-full border-2',
                c.active ? 'border-turquoise bg-turquoise' : 'border-ink/20',
              )}
            >
              {c.active && (
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                  <path d="M1.5 4l2 2 3-3.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              )}
            </span>
          </div>
        ))}

        {/* FAST option */}
        <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-teal/40 bg-aqua-2 px-3 py-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-turquoise">
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M7 1 2.5 7H6l-1 4L9.5 5H6l1-4z" fill="#fff" />
            </svg>
          </span>
          <span className="flex-1 text-[11px] font-bold text-teal-deep">FAST ile öde</span>
          <span className="rounded-full bg-white px-1.5 py-0.5 text-[8px] font-bold text-teal">7/24</span>
        </div>
      </div>

      {/* installments */}
      <div className="mt-2.5 flex gap-1.5">
        {['Tek çekim', '3 taksit', '6 taksit'].map((o, i) => (
          <span
            key={o}
            className={clsx(
              'rounded-full px-2.5 py-1 text-[9px] font-bold',
              i === 0 ? 'bg-ink text-white' : 'bg-white text-ink-soft',
            )}
          >
            {o}
          </span>
        ))}
      </div>

      {/* pay */}
      <div className="mt-auto">
        <div className="rounded-xl bg-turquoise py-3 text-center text-[13px] font-extrabold text-ink shadow-clay-sm">
          ₺1.247,50 Öde
        </div>
        <p className="mt-1.5 text-center text-[8px] text-ink-soft">
          Ödemeniz Payora güvencesiyle şifrelenir
        </p>
      </div>
    </div>
  )
}
