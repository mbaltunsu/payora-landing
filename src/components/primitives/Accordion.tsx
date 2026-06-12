import { useId, useState } from 'react'
import { clsx } from 'clsx'

interface AccordionItem {
  q: string
  a: string
}

export function Accordion({ items }: { items: readonly AccordionItem[] }) {
  const [open, setOpen] = useState<number>(0)
  const baseId = useId()

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i
        const panelId = `${baseId}-panel-${i}`
        const buttonId = `${baseId}-button-${i}`
        return (
          <div
            key={item.q}
            className={clsx(
              'rounded-card border bg-white transition-colors duration-300',
              isOpen ? 'border-turquoise/40 shadow-clay-sm' : 'border-transparent',
            )}
          >
            <h3>
              <button
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-card px-6 py-5 text-left text-base font-bold text-ink sm:text-lg"
              >
                {item.q}
                <span
                  aria-hidden="true"
                  className={clsx(
                    'grid size-8 shrink-0 place-items-center rounded-full bg-aqua text-teal-deep transition-transform duration-300',
                    isOpen && 'rotate-45',
                  )}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="accordion-panel"
              data-open={isOpen}
            >
              <div>
                <p className="px-6 pb-6 leading-relaxed text-ink-soft">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
