import { useT } from '@/i18n'
import { banks } from '@/data/banks'
import { Marquee } from '@/components/primitives/Marquee'
import { Reveal } from '@/components/primitives/Reveal'

function BankPill({ name, weight, tracking, uppercase }: (typeof banks)[number]) {
  return (
    <span className="mx-2 flex items-center rounded-2xl border border-white/80 bg-white/70 px-7 py-4 whitespace-nowrap shadow-clay-sm/50 transition-colors hover:border-aqua">
      <span
        className="text-lg text-ink/60 transition-colors select-none hover:text-ink"
        style={{
          fontWeight: weight,
          letterSpacing: tracking,
          textTransform: uppercase ? 'uppercase' : undefined,
        }}
      >
        {name}
      </span>
    </span>
  )
}

export function BankMarquee() {
  const t = useT()
  const half = Math.ceil(banks.length / 2)

  return (
    <section id="banks" aria-labelledby="banks-title" className="py-20 sm:py-24">
      <Reveal className="mb-10 text-center">
        <h2 id="banks-title" className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {t.banks.title} <span className="accent">{t.banks.titleAccent}</span>
        </h2>
      </Reveal>

      <div className="flex flex-col gap-4">
        <Marquee duration={42}>
          {banks.slice(0, half).map((b) => (
            <BankPill key={b.name} {...b} />
          ))}
        </Marquee>
        <Marquee duration={48} reverse>
          {banks.slice(half).map((b) => (
            <BankPill key={b.name} {...b} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
