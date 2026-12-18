import Navbar from './components/Navbar'
import Hero from './components/Hero'
import InfrastructureThreads from './components/InfrastructureThreads'
import InfrastructureShowcase from './components/InfrastructureShowcase'
import ThreatIntelligence from './components/ThreatIntelligence'
import CybersecurityAudit from './components/CybersecurityAudit'
import ProductsShowcase from './components/ProductsShowcase'
import SecurityAssessmentLab from './components/SecurityAssessmentLab'
import AuditTimeline from './components/AuditTimeline'
import Industries from './components/Industries'
import CompanyCredibility from './components/CompanyCredibility'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a href="#infrastructure" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <InfrastructureThreads />
        <InfrastructureShowcase />
        <ThreatIntelligence />
        <CybersecurityAudit />
        <ProductsShowcase />
        <SecurityAssessmentLab />
        <AuditTimeline />
        <Industries />
        <CompanyCredibility />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
