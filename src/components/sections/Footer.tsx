import { useT } from '@/i18n'
import { Logo } from '@/components/Logo'

export function Footer() {
  const t = useT()

  const cols = [
    { title: t.footer.product, links: t.footer.productLinks },
    { title: t.footer.company, links: t.footer.companyLinks },
    { title: t.footer.legal, links: t.footer.legalLinks },
  ]

  return (
    <footer className="dark-section grain relative mt-24 overflow-hidden rounded-t-[2.5rem] bg-ink text-white">
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo size="lg" dark />
            <p className="text-white/60">{t.footer.tagline}</p>
            <div className="mt-2 flex flex-col gap-1 text-sm">
              <span className="font-semibold tracking-wide text-white/40 uppercase">
                {t.footer.contact}
              </span>
              <a href="tel:+908502550000" className="w-fit font-mono text-white/80 hover:text-turquoise-bright">
                {t.footer.phone}
              </a>
              <a href="mailto:merhaba@payora.com.tr" className="w-fit font-mono text-white/80 hover:text-turquoise-bright">
                {t.footer.email}
              </a>
            </div>
          </div>

          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <span className="text-sm font-semibold tracking-wide text-white/40 uppercase">
                {col.title}
              </span>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#hero" className="text-white/75 transition-colors hover:text-turquoise-bright">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-sm leading-relaxed text-white/40">{t.footer.note}</p>
          <p className="mt-4 text-sm text-white/60">{t.footer.rights}</p>
        </div>
      </div>

      {/* oversized watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-10 select-none"
      >
        <span className="block translate-y-[28%] bg-gradient-to-b from-white/10 to-white/0 bg-clip-text text-center text-[21vw] leading-none font-black tracking-tight text-transparent">
          payora
        </span>
      </div>
    </footer>
  )
}
