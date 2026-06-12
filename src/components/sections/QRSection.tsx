import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/primitives/Reveal'
import { Badge } from '@/components/primitives/Badge'
import { QRCodeSVG } from '@/components/illustrations/QRCodeSVG'

export function QRSection() {
  const t = useT()

  return (
    <Section id="qr" className="py-20 sm:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* QR card */}
        <Reveal className="order-2 flex justify-center lg:order-1">
          <div className="relative">
            {/* pulse rings behind */}
            <span aria-hidden="true" className="absolute inset-0 -z-10 grid place-items-center">
              <span className="size-72 animate-pulse-ring rounded-full border-2 border-turquoise/40 sm:size-96" />
            </span>

            <div className="rotate-[-3deg] rounded-card-xl bg-white p-7 shadow-clay-lg transition-transform duration-500 hover:rotate-0 sm:p-9">
              <div className="mb-4 flex items-center justify-between gap-6">
                <Badge>TR Karekod</Badge>
                <span className="font-mono text-sm font-bold text-ink">₺1.240,00</span>
              </div>
              <QRCodeSVG size={264} seed={7} />
              <p className="mt-4 text-center text-sm font-medium text-ink-soft">{t.qr.scanLabel}</p>
            </div>

            {/* sand sticker */}
            <span
              aria-hidden="true"
              className="absolute -top-4 -right-4 grid size-16 rotate-12 place-items-center rounded-2xl bg-sand text-[10px] font-black text-[#7A4D0B] shadow-clay-sm"
            >
              7/24
            </span>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            sectionId="qr"
            eyebrow={t.qr.eyebrow}
            title={t.qr.title}
            titleAccent={t.qr.titleAccent}
            subtitle={t.qr.subtitle}
            align="left"
            className="mb-8 sm:mb-10"
          />

          <Stagger className="flex flex-col gap-5" stagger={0.12}>
            {t.qr.points.map((p, i) => (
              <StaggerItem key={p.title}>
                <div className="flex gap-4 rounded-card bg-white p-5 shadow-clay-sm transition-shadow duration-300 hover:shadow-clay">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-aqua font-mono text-sm font-black text-teal-deep">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  )
}
