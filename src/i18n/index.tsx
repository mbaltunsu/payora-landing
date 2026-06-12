import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { tr } from './tr'
import { en } from './en'
import type { Dict } from './tr'

export type Locale = 'tr' | 'en'

const dicts: Record<Locale, Dict> = { tr, en }

interface LocaleCtx {
  locale: Locale
  setLocale: (l: Locale) => void
  t: Dict
}

const Ctx = createContext<LocaleCtx | null>(null)

function initialLocale(): Locale {
  if (typeof window === 'undefined') return 'tr'
  const stored = window.localStorage.getItem('payora-locale')
  return stored === 'en' ? 'en' : 'tr'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    window.localStorage.setItem('payora-locale', l)
    document.documentElement.lang = l
  }, [])

  const value = useMemo<LocaleCtx>(
    () => ({ locale, setLocale, t: dicts[locale] }),
    [locale, setLocale],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLocale(): LocaleCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider')
  return ctx
}

export function useT(): Dict {
  return useLocale().t
}
