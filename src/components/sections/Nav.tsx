import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { clsx } from 'clsx'
import { useLocale } from '@/i18n'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/primitives/Button'

export function Nav() {
  const { t, locale, setLocale } = useLocale()
  const { scrollYProgress, scrollY } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => scrollY.on('change', (v) => setScrolled(v > 24)), [scrollY])

  const links = [
    { href: '#methods', label: t.nav.products },
    { href: '#fast', label: t.nav.fast },
    { href: '#qr', label: t.nav.qr },
    { href: '#developers', label: t.nav.developers },
    { href: '#steps', label: t.nav.pricing },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* scroll progress */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-turquoise via-teal to-sand"
        style={{ scaleX: progress }}
      />

      <nav
        aria-label="Ana menü"
        className={clsx(
          'mx-auto mt-3 flex max-w-6xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-6',
          scrolled
            ? 'mx-3 border-white/60 bg-white/70 shadow-clay-sm backdrop-blur-xl sm:mx-auto'
            : 'border-transparent bg-transparent',
        )}
      >
        <a href="#hero" aria-label="Payora — başa dön" className="shrink-0">
          <Logo size="md" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-aqua/60 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* locale switch */}
          <div
            role="group"
            aria-label="Dil / Language"
            className="flex rounded-full border border-ink/10 bg-white/50 p-0.5 text-xs font-bold"
          >
            {(['tr', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={clsx(
                  'cursor-pointer rounded-full px-2.5 py-1.5 uppercase transition-colors',
                  locale === l ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink',
                )}
              >
                {l}
              </button>
            ))}
          </div>

          <a
            href="#apply"
            className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:text-ink md:block"
          >
            {t.nav.login}
          </a>

          <span className="hidden sm:block">
            <Button href="#apply" size="md">
              {t.nav.apply}
            </Button>
          </span>

          {/* mobile menu toggle */}
          <button
            className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/70 lg:hidden"
            aria-expanded={menuOpen}
            aria-label="Menü"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M2 4.5h14M2 9h14M2 13.5h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* mobile dropdown */}
      {menuOpen && (
        <div className="mx-3 mt-2 rounded-card-lg border border-white/60 bg-white/90 p-3 shadow-clay backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 font-semibold text-ink hover:bg-aqua/60"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <Button href="#apply" className="w-full" onClick={() => setMenuOpen(false)}>
                {t.nav.apply}
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
