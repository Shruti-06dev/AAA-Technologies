import { company, navLinks, sentinelNavLinks, services as homeServices } from '../../data/content'
import { sentinelServices, serviceSlugs } from '../../data/siteContent'
import { openView, viewHref } from '../../hooks/useRouter'
import { Logo, scrollToId, navigateTo } from '../common/ui'

// Inner-page links shown in the footer's Company column.
const companyLinks = [['About Us', 'about/overview'], ['Blog', 'blog'], ['Events & News', 'about/gallery-events'], ['Investor Relations', 'investors/relations'], ['Careers', 'careers'], ['Contact Us', 'contact']]

// Brand marks on a 24x24 grid (lucide-react has no brand icons).
const socialIcons = {
  linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45z',
  facebook: 'M24 12.07C24 5.45 18.63.07 12 .07S0 5.45 0 12.07c0 5.99 4.39 10.95 10.12 11.85v-8.38H7.08v-3.47h3.04V9.43c0-3.01 1.8-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.26h3.33l-.53 3.47h-2.8v8.38C19.61 23.02 24 18.06 24 12.07z',
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z',
  x: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z',
  youtube: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
}

// Renders social media icon links in the footer from company.socials (data/content.js).
function SocialLinks({ light }) {
  const cls = light
    ? 'border-[var(--color-line)] bg-white text-[#35268F] hover:border-[#5240e0] hover:bg-[#5240e0] hover:text-white'
    : 'border-white/15 text-indigo-100/80 hover:border-white hover:bg-white hover:text-[#120b30]'
  return (
    <ul aria-label="Follow us on social media" className="mt-5 flex flex-wrap gap-2.5">
      {company.socials.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noreferrer" aria-label={`${company.name} on ${s.label} (opens in a new tab)`} title={s.label} className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${cls}`}>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d={socialIcons[s.id]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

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
          <SocialLinks light={isSentinel} />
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
