import { useState } from 'react'
import { motion } from 'motion/react'
import { clsx } from 'clsx'
import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Reveal } from '@/components/primitives/Reveal'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { curlLines, curlText, jsLines, jsText } from '@/data/codeSnippets'

export function Developers() {
  const t = useT()
  const [tab, setTab] = useState<'curl' | 'js'>('js')
  const [copied, setCopied] = useState(false)

  const lines = tab === 'curl' ? curlLines : jsLines

  async function copy() {
    try {
      await navigator.clipboard.writeText(tab === 'curl' ? curlText : jsText)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <Section id="developers" className="py-20 sm:py-28" width="wide" dark>
      <div className="grain relative overflow-hidden rounded-card-xl bg-ink px-6 py-14 shadow-clay-lg sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute -bottom-44 -left-24 size-[30rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgb(0 210 187 / 0.13), transparent 65%)' }}
        />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading
              sectionId="developers"
              eyebrow={t.dev.eyebrow}
              title={t.dev.title}
              titleAccent={t.dev.titleAccent}
              subtitle={t.dev.subtitle}
              align="left"
              dark
              className="mb-8"
            />
            <div className="mb-8 flex flex-wrap gap-2.5">
              {t.dev.sdks.map((s) => (
                <Badge key={s} variant="dark">
                  {s}
                </Badge>
              ))}
            </div>
            <Button href="#apply" variant="light" size="lg">
              {t.dev.docsCta}
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
          </div>

          {/* code window */}
          <Reveal>
            <div className="overflow-hidden rounded-card-lg border border-white/10 bg-[#0A1422] shadow-clay-lg">
              {/* window chrome */}
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-3 rounded-full bg-coral/80" />
                  <span className="size-3 rounded-full bg-sand/80" />
                  <span className="size-3 rounded-full bg-turquoise/80" />
                </div>
                <div className="flex rounded-lg bg-white/[0.06] p-0.5" role="tablist" aria-label="Kod örneği dili">
                  {(['js', 'curl'] as const).map((k) => (
                    <button
                      key={k}
                      role="tab"
                      aria-selected={tab === k}
                      onClick={() => setTab(k)}
                      className={clsx(
                        'cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors',
                        tab === k ? 'bg-turquoise text-ink' : 'text-white/55 hover:text-white',
                      )}
                    >
                      {k === 'js' ? t.dev.tabs.js : t.dev.tabs.curl}
                    </button>
                  ))}
                </div>
                <button
                  onClick={copy}
                  className="cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold text-white/55 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {copied ? t.dev.copied : t.dev.copy}
                </button>
              </div>

              {/* code body */}
              <div className="overflow-x-auto px-6 py-5">
                <pre className="font-mono text-[13px] leading-relaxed">
                  <code>
                    {lines.map((line, i) => (
                      <motion.div
                        key={`${tab}-${i}`}
                        className="flex min-h-[1.6em] gap-4"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.07 }}
                      >
                        <span className="w-5 shrink-0 text-right text-white/25 select-none" aria-hidden="true">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">{line}</span>
                      </motion.div>
                    ))}
                    {/* blinking caret */}
                    <motion.div
                      key={`${tab}-caret`}
                      className="flex gap-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: lines.length * 0.07 + 0.2 }}
                    >
                      <span className="w-5" />
                      <span className="animate-caret inline-block h-[1.25em] w-[7px] rounded-[2px] bg-turquoise-bright" aria-hidden="true" />
                    </motion.div>
                  </code>
                </pre>
              </div>

              {/* response strip */}
              <div className="border-t border-white/8 bg-white/[0.03] px-6 py-3 font-mono text-xs">
                <span className="text-white/35">→ </span>
                <span className="text-turquoise-bright">201</span>
                <span className="text-white/60"> payment.created</span>
                <span className="text-white/35"> • fast • </span>
                <span className="text-sand">"durum": "ödendi"</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
