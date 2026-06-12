import type { ReactNode } from 'react'
import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Stagger, StaggerItem } from '@/components/primitives/Reveal'
import { TiltCard } from '@/components/primitives/TiltCard'
import { ClayIcon } from '@/components/illustrations/ClayIcon'
import { PayCard } from '@/components/illustrations/PayCard'
import { LinkChain } from '@/components/illustrations/LinkChain'
import { QRTile } from '@/components/illustrations/QRTile'
import { BoltFast } from '@/components/illustrations/BoltFast'
import { RefreshClay } from '@/components/illustrations/RefreshClay'
import { StoreClay } from '@/components/illustrations/StoreClay'

const icons: ReactNode[] = [
  <PayCard size={104} key="card" />,
  <LinkChain size={96} key="link" />,
  <QRTile size={96} key="qr" />,
  <BoltFast size={96} key="bolt" />,
  <RefreshClay size={96} key="refresh" />,
  <StoreClay size={96} key="store" />,
]

export function PaymentMethods() {
  const t = useT()

  return (
    <Section id="methods" className="py-20 sm:py-28">
      <SectionHeading
        sectionId="methods"
        eyebrow={t.methods.eyebrow}
        title={t.methods.title}
        titleAccent={t.methods.titleAccent}
        subtitle={t.methods.subtitle}
      />

      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {t.methods.items.map((item, i) => (
          <StaggerItem key={item.title}>
            <TiltCard className="group rounded-card-lg bg-white p-7 shadow-clay-sm transition-shadow duration-300 hover:shadow-clay">
              <div className="mb-5 flex h-28 items-center">
                <ClayIcon size={i === 0 ? 104 : 96} className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-105">
                  {icons[i]}
                </ClayIcon>
              </div>
              <h3 className="mb-2 text-xl font-bold text-ink">{item.title}</h3>
              <p className="leading-relaxed text-ink-soft">{item.desc}</p>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
