import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Stagger, StaggerItem } from '@/components/primitives/Reveal'
import { ClayIcon } from '@/components/illustrations/ClayIcon'
import { ShieldLock } from '@/components/illustrations/ShieldLock'

const glyphs = ['check', 'lock', 'eye', 'key'] as const

export function Security() {
  const t = useT()

  return (
    <Section id="security" className="py-20 sm:py-28">
      <SectionHeading
        sectionId="security"
        eyebrow={t.security.eyebrow}
        title={t.security.title}
        titleAccent={t.security.titleAccent}
      />

      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
        {t.security.items.map((item, i) => (
          <StaggerItem key={item.title}>
            <div className="dark-section group grain relative h-full overflow-hidden rounded-card-lg bg-ink p-7 text-white shadow-clay transition-transform duration-500 ease-out hover:-translate-y-1.5">
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 size-44 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: 'radial-gradient(circle, rgb(0 210 187 / 0.25), transparent 70%)' }}
              />
              <ClayIcon size={88} className="mb-5">
                <ShieldLock size={88} glyph={glyphs[i]} />
              </ClayIcon>
              <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/65">{item.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
