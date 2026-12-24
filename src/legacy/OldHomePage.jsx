import Navbar from './Navbar'
import Hero from './Hero'
import TrustStrip from '../components/sections/TrustStrip'
import LogoCarousel from '../components/common/LogoCarousel'
import WhatWeDo from './WhatWeDo'
import ThreatMap from './ThreatMap'
import AuditReport from '../components/sections/AuditReport'
import StickyCta from '../components/layout/StickyCta'
import Process from './Process'
import CaseHighlights from '../components/sections/CaseHighlights'
import InvestorStrip from '../components/sections/InvestorStrip'
import TrackRecord from './TrackRecord'
import ContactSection from './ContactSection'
import Journey from '../components/sections/Journey'
import Industries from '../components/sections/Industries'
import Testimonials from '../components/sections/Testimonials'
import Awards from './Awards'
import Leadership from './Leadership'
import Footer from '../components/layout/Footer'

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
