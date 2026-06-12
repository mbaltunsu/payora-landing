import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Stagger, StaggerItem } from '@/components/primitives/Reveal'

export function Steps() {
  const t = useT()

  return (
    <Section id="steps" className="py-20 sm:py-28">
      <SectionHeading
        sectionId="steps"
        eyebrow={t.steps.eyebrow}
        title={t.steps.title}
        titleAccent={t.steps.titleAccent}
      />

      <Stagger className="relative grid gap-5 md:grid-cols-3" stagger={0.14}>
        {/* connecting dashes */}
        <div aria-hidden="true" className="absolute top-12 right-[18%] left-[18%] hidden md:block">
          <svg width="100%" height="4" fill="none">
            <line x1="0" y1="2" x2="100%" y2="2" stroke="#74BFB4" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
          </svg>
        </div>

        {t.steps.items.map((item, i) => (
          <StaggerItem key={item.title}>
            <div className="relative flex h-full flex-col items-center rounded-card-lg bg-white p-8 text-center shadow-clay-sm transition-shadow duration-300 hover:shadow-clay">
              <span className="mb-5 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-turquoise-bright to-teal text-2xl font-black text-white shadow-clay-sm">
                {i + 1}
              </span>
              <h3 className="mb-2 text-xl font-bold text-ink">{item.title}</h3>
              <p className="leading-relaxed text-ink-soft">{item.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
