import { useT } from './i18n'
import { Nav } from './components/sections/Nav'
import { Hero } from './components/sections/Hero'
import { BankMarquee } from './components/sections/BankMarquee'
import { PaymentMethods } from './components/sections/PaymentMethods'
import { PhoneShowcase } from './components/sections/PhoneShowcase'
import { FastSection } from './components/sections/FastSection'
import { QRSection } from './components/sections/QRSection'
import { Fiscalization } from './components/sections/Fiscalization'
import { Payouts } from './components/sections/Payouts'
import { LiveFeed } from './components/sections/LiveFeed'
import { Developers } from './components/sections/Developers'
import { Security } from './components/sections/Security'
import { Steps } from './components/sections/Steps'
import { FAQ } from './components/sections/FAQ'
import { FinalCTA } from './components/sections/FinalCTA'
import { Footer } from './components/sections/Footer'

export default function App() {
  const t = useT()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <BankMarquee />
        <PaymentMethods />
        <PhoneShowcase />
        <FastSection />
        <QRSection />
        <Fiscalization />
        <Payouts />
        <LiveFeed />
        <Developers />
        <Security />
        <Steps />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}
