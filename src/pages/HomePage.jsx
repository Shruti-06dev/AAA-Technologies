import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import TrustStrip from '../components/TrustStrip'
import LogoCarousel from '../components/LogoCarousel'
import WhatWeDo from '../components/WhatWeDo'
import ThreatMap from '../components/ThreatMap'
import AuditReport from '../components/AuditReport'
import StickyCta from '../components/StickyCta'
import Process from '../components/Process'
import CaseHighlights from '../components/CaseHighlights'
import InvestorStrip from '../components/InvestorStrip'
import TrackRecord from '../components/TrackRecord'
import ContactSection from '../components/ContactSection'
import Journey from '../components/Journey'
import Industries from '../components/Industries'
import Testimonials from '../components/Testimonials'
import Awards from '../components/Awards'
import Leadership from '../components/Leadership'
import Footer from '../components/Footer'

import { useForceLight } from '../hooks/useTheme'

export default function HomePage() {
  useForceLight() // TEMPORARY: root homepage stays in light mode. Remove this line to restore dark mode here.
  return (
    <>
      <a href="#services" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <LogoCarousel />
        <WhatWeDo />
        <ThreatMap />
        <Process />
        <AuditReport />
        <CaseHighlights />
        <TrackRecord />
        <ContactSection />
        <Journey />
        <Industries />
        <Testimonials />
        <Awards />
        <Leadership />
        <InvestorStrip />
      </main>
      <Footer />
      <StickyCta />
    </>
  )
}
