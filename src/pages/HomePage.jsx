import PageRouter from './CorporatePages'
import { useView } from '../hooks/useRouter'
import Navbar from '../components/layout/Navbar'
import NewsTicker from '../components/layout/NewsTicker'
import Hero from '../components/sections/Hero'
import TrustStrip from '../components/sections/TrustStrip'
import InfraTopology from '../components/sections/InfraTopology'
import LivePosture from '../components/sections/LivePosture'
import ServicesTabs from '../components/sections/ServicesTabs'
import AcademiaTab from '../components/layout/AcademiaTab'
import Industries from '../components/sections/Industries'
import ProcessStepper from '../components/sections/ProcessStepper'
import AuditReport from '../components/sections/AuditReport'
import CaseHighlights from '../components/sections/CaseHighlights'
import LogoCarousel from '../components/common/LogoCarousel'
import Testimonials from '../components/sections/Testimonials'
import AwardsHall from '../components/sections/AwardsHall'
// Temporarily hidden from the homepage; /about/management and /investors/board still use LeaderCards from LeadershipReel.jsx.
// import LeadershipReel from '../components/sections/LeadershipReel'
import InvestorStrip from '../components/sections/InvestorStrip'
import ContactForm from '../components/sections/ContactForm'
import { sentinelCredentials } from '../data/siteContent'
import Journey from '../components/sections/Journey'
import Footer from '../components/layout/Footer'
import StickyCta from '../components/layout/StickyCta'
import { useApplyTheme } from '../hooks/useTheme'

export default function HomePage() {
  useApplyTheme()
  const view = useView()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      <Navbar />
      <main id="main">
        {view ? <PageRouter view={view} /> : <>
        <NewsTicker />
        <Hero />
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
        {/* <LeadershipReel /> */}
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
