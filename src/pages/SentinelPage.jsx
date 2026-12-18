import SentinelViews from '../components/SentinelViews'
import { useView } from '../hooks/useSentinelView'
import SentinelNavbar from '../components/SentinelNavbar'
import SentinelHero from '../components/SentinelHero'
import TrustStrip from '../components/TrustStrip'
import InfraTopology from '../components/InfraTopology'
import LivePosture from '../components/LivePosture'
import ServicesTabs from '../components/ServicesTabs'
// Expertise / AI Assurance / Engagement now live on their own pages (/expertise, /ai-assurance, /engagement),
// so the homepage no longer renders them. The components stay in place for reuse.
// import ExpertiseTabs from '../components/ExpertiseTabs'
// import AiAssurance from '../components/AiAssurance'
// import EngagementModels from '../components/EngagementModels'
import AcademiaTab from '../components/AcademiaTab'
import Industries from '../components/Industries'
import ProcessStepper from '../components/ProcessStepper'
import AuditReport from '../components/AuditReport'
import CaseHighlights from '../components/CaseHighlights'
import LogoCarousel from '../components/LogoCarousel'
import Testimonials from '../components/Testimonials'
import AwardsHall from '../components/AwardsHall'
import LeadershipReel from '../components/LeadershipReel'
import InvestorStrip from '../components/InvestorStrip'
import ContactForm from '../components/ContactForm'
import { sentinelCredentials } from '../data/sentinelContent'
import Journey from '../components/Journey'
import Footer from '../components/Footer'
import StickyCta from '../components/StickyCta'
import { useApplyTheme } from '../hooks/useTheme'

export default function SentinelPage() {
  useApplyTheme()
  const view = useView()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      <SentinelNavbar />
      <main id="main">
        {view ? <SentinelViews view={view} /> : <>
        <SentinelHero />
        <TrustStrip items={sentinelCredentials} />
        <InfraTopology />
        <LivePosture />
        <ServicesTabs />
        <ProcessStepper />
        <AuditReport />
        <CaseHighlights />
            <Journey />
        <LogoCarousel />
        <Industries />
        <Testimonials />
        <AwardsHall />
        <LeadershipReel />
        <InvestorStrip light />
        <ContactForm />
        </>}
      </main>
      <Footer route="/sentinel" />
      <StickyCta route="/sentinel" />
      <AcademiaTab />
    </>
  )
}
