import { company, navLinks, sentinelNavLinks, services as homeServices } from '../../data/content'
import { sentinelServices, serviceSlugs } from '../../data/siteContent'
import { openView, viewHref } from '../../hooks/useRouter'
import { Logo, scrollToId, navigateTo } from '../common/ui'

// Footer content as on the main site (aaawebsite Navigation.tsx Footer).
const companyLinks = [['About Us', 'about/overview'], ['Blog', 'blog'], ['Events & News', 'about/gallery-events'], ['Investor Relations', 'investors/relations'], ['Careers', 'careers'], ['Contact Us', 'contact']]

export default function Footer({ route = '/' }) {
  const isSentinel = route === '/sentinel'
  const links = isSentinel ? sentinelNavLinks : navLinks
  const services = isSentinel ? sentinelServices : homeServices
  const linkCls = isSentinel ? 'text-[#524f78] transition-colors hover:text-[#5240e0]' : 'text-indigo-100/70 transition-colors hover:text-white'
  const headCls = isSentinel ? 'mb-4 font-mono text-[11px] uppercase tracking-[.22em] text-[#5240e0]' : 'mb-4 font-mono text-[11px] uppercase tracking-[.22em] text-indigo-200'

  return (
    <footer className={`relative ${isSentinel ? 'border-t border-[var(--color-line)] bg-[#f4f2ff] text-[#524f78]' : 'bg-[#120b30] text-indigo-100/70'}`}>
      <div className="flex h-1" aria-hidden="true"><i className="flex-1 bg-[#e2262b]" /><i className="flex-1 bg-[#008253]" /><i className="flex-1 bg-[#4a5bd6]" /></div>
      <div className="mx-auto grid max-w-none gap-10 px-[clamp(1.125rem,4.5vw,5.5rem)] py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.4fr]">
        <div>
          <span className="inline-block rounded-md bg-white p-2 shadow-sm"><Logo className="h-14 w-auto" /></span>
          {isSentinel && <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[.16em] text-[#5240e0]">Assessment · Assurance · Accountability · Intelligence</p>}
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{isSentinel ? "A global CERT-In empanelled Cyber Security audit and IT assurance company. Securing cyber assets worldwide since 2000." : company.description}</p>
          {isSentinel && <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">{['CERT-In', 'ISO 27001', 'NSE & BSE'].map((b) => <li key={b} className="rounded border border-[var(--color-line)] bg-white px-2.5 py-1 text-[#35268F]">{b}</li>)}</ul>}
        </div>
        <nav aria-label="Footer quick links">
          <h4 className={headCls}>{isSentinel ? 'Company' : 'Quick Links'}</h4>
          <ul className="space-y-2 text-sm">
            {isSentinel && companyLinks.map(([label, page]) => <li key={page}><a href={viewHref(page)} onClick={(e) => { e.preventDefault(); openView(page) }} className={linkCls}>{label}</a></li>)}
            {!isSentinel && links.map((l) => <li key={l.id}><a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }} className={linkCls}>{l.label}</a></li>)}
            {!isSentinel && <li>
              <a href={'/sentinel'} onClick={(e) => { e.preventDefault(); navigateTo('/sentinel') }} className={`font-semibold ${linkCls}`}>
                Live Console ↗
              </a>
            </li>}
          </ul>
        </nav>
        <div>
          <h4 className={headCls}>Services</h4>
          <ul className="space-y-2 text-sm">
            {services.map((s, i) => <li key={s.id}>{isSentinel
              ? <a href={viewHref(`services/${serviceSlugs[i]}`)} onClick={(e) => { e.preventDefault(); openView(`services/${serviceSlugs[i]}`) }} className={linkCls}>{s.title}</a>
              : <a href="#services" onClick={(e) => { e.preventDefault(); scrollToId('services') }} className={linkCls}>{s.title}</a>}</li>)}
          </ul>
        </div>
        <div className="text-sm">
          <h4 className={headCls}>{isSentinel ? 'Get in touch' : 'Contact'}</h4>
          <p className="leading-relaxed">{company.address}</p>
          <p className="mt-3"><a className={linkCls} href={company.phoneHref}>{company.phone}</a></p>
          <p><a className={linkCls} href={`mailto:${company.email}`}>{company.email}</a></p>
          <p className="mt-3"><a className={`font-semibold hover:underline ${isSentinel ? 'text-[#5240e0]' : 'text-white'}`} href={company.website} target="_blank" rel="noreferrer">www.aaatechnologies.co.in ↗</a></p>
        </div>
      </div>
      <div className={`border-t px-5 py-5 text-center text-xs ${isSentinel ? 'border-[var(--color-line)] text-[#7a779c]' : 'border-white/10 text-indigo-100/50'}`}>
        © {new Date().getFullYear()} {isSentinel ? 'AAA Technologies Ltd' : company.legal}. All rights reserved.{isSentinel && <span className="mt-1 block">CERT-In Empanelled · ISO 9001:2015 &amp; ISO 27001:2022 · NSE &amp; BSE Listed</span>}
      </div>
    </footer>
  )
}
