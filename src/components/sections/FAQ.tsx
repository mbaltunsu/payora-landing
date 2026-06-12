import { useT } from '@/i18n'
import { Section } from '@/components/primitives/Section'
import { SectionHeading } from '@/components/primitives/SectionHeading'
import { Reveal } from '@/components/primitives/Reveal'
import { Accordion } from '@/components/primitives/Accordion'

export function FAQ() {
  const t = useT()

  return (
    <Section id="faq" className="py-20 sm:py-28">
      <SectionHeading
        sectionId="faq"
        eyebrow={t.faq.eyebrow}
        title={t.faq.title}
        titleAccent={t.faq.titleAccent}
      />
      <Reveal className="mx-auto max-w-3xl">
        <Accordion items={t.faq.items} />
      </Reveal>
    </Section>
  )
}
