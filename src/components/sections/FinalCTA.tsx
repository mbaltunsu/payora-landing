import { useState } from 'react'
import type { FormEvent } from 'react'
import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { Reveal } from '@/components/primitives/Reveal'
import { Button } from '@/components/primitives/Button'

const fields = [
  { key: 'name', type: 'text', autoComplete: 'name' },
  { key: 'email', type: 'email', autoComplete: 'email' },
  { key: 'phone', type: 'tel', autoComplete: 'tel' },
  { key: 'company', type: 'text', autoComplete: 'organization' },
] as const

export function FinalCTA() {
  const t = useT()
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const errs: Record<string, boolean> = {}
    for (const f of fields) {
      if (!String(data.get(f.key) ?? '').trim()) errs[f.key] = true
    }
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSubmitted(true)
  }

  return (
    <Section id="apply" className="py-20 sm:py-28" width="wide" dark>
      <Reveal>
        <div className="grain relative overflow-hidden rounded-card-xl bg-ink px-6 py-14 shadow-clay-lg sm:px-12 sm:py-16 lg:px-16">
          {/* glow blobs */}
          <div
            aria-hidden="true"
            className="absolute -top-32 -left-24 size-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgb(0 210 187 / 0.22), transparent 65%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute -right-28 -bottom-40 size-[28rem] rounded-full"
            style={{ background: 'radial-gradient(circle, rgb(245 201 123 / 0.13), transparent 65%)' }}
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 id="apply-title" className="text-4xl leading-[1.06] font-black tracking-tight text-balance text-white sm:text-5xl">
                {t.cta.title} <span className="accent-bright">{t.cta.titleAccent}</span>
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">{t.cta.subtitle}</p>

              <ul className="mt-8 flex flex-col gap-3">
                {t.steps.items.map((s, i) => (
                  <li key={s.title} className="flex items-center gap-3 text-white/80">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-turquoise/20 text-xs font-bold text-turquoise-bright">
                      {i + 1}
                    </span>
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card-lg bg-white/[0.07] p-6 backdrop-blur-sm sm:p-8">
              {submitted ? (
                <div role="status" aria-live="polite" className="flex min-h-72 flex-col items-center justify-center gap-4 text-center">
                  <span className="grid size-16 place-items-center rounded-full bg-turquoise">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                      <path d="M6 14.5l5.5 5.5L22 9" stroke="#0E1B2C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p className="max-w-sm text-lg font-semibold text-white">{t.cta.form.success}</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => (
                    <div key={f.key} className={f.key === 'company' || f.key === 'name' ? 'sm:col-span-2' : ''}>
                      <label htmlFor={`cta-${f.key}`} className="mb-1.5 block text-sm font-semibold text-white/80">
                        {t.cta.form[f.key]}
                      </label>
                      <input
                        id={`cta-${f.key}`}
                        name={f.key}
                        type={f.type}
                        autoComplete={f.autoComplete}
                        aria-invalid={errors[f.key] || undefined}
                        aria-describedby={errors[f.key] ? `cta-${f.key}-err` : undefined}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-white/30 transition-colors outline-none focus:border-turquoise-bright focus:bg-white/15"
                        onChange={() => setErrors((p) => ({ ...p, [f.key]: false }))}
                      />
                      {errors[f.key] && (
                        <p id={`cta-${f.key}-err`} className="mt-1 text-sm font-medium text-coral">
                          {t.cta.form.required}
                        </p>
                      )}
                    </div>
                  ))}
                  <Button type="submit" size="lg" className="mt-2 w-full sm:col-span-2">
                    {t.cta.form.submit}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
