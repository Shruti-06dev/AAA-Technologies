import logo from '../assets/logo.png'
import { auditDomains, company, navLinks, offerings } from '../data/services'
import { capabilities } from '../data/products'
import { scrollToId } from './ui'

const link = 'text-muted transition-colors hover:text-white'
const head = 'mb-4 font-mono text-[11px] uppercase tracking-[.24em] text-cyan'

// Brand icons are not part of lucide-react, so the four official profiles use small inline SVGs
const SOCIAL = [
  ['LinkedIn', company.social.linkedin, 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z'],
  ['Facebook', company.social.facebook, 'M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.700 2.200 15.700 2 14.600 2 12.100 2 10.500 3.500 10.500 6.200v2.300H8V12h2.500v10H14V12h2.600l.4-3.500z'],
  ['Instagram', company.social.instagram, 'M7.500 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2zm0 1.800A3.700 3.700 0 0 0 3.800 7.500v9a3.700 3.700 0 0 0 3.700 3.700h9a3.700 3.700 0 0 0 3.700-3.700v-9a3.700 3.700 0 0 0-3.700-3.700zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.800a3.200 3.200 0 1 0 0 6.400 3.200 3.200 0 0 0 0-6.400zM17.300 5.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z'],
  ['X', company.social.x, 'M18.200 2.500h3.100l-6.800 7.700 8 10.600h-6.200l-4.900-6.400-5.600 6.400H2.700l7.200-8.300L2.200 2.500h6.400l4.400 5.800zm-1.100 16.500h1.700L7.300 4.300H5.500z'],
]

export default function Footer() {
  return (
    <footer className="relative border-t hair bg-[#04070C]">
      <div className="absolute inset-x-0 top-0 flex h-px" aria-hidden="true"><i className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan/60 to-transparent" /></div>
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.5fr_1fr_1.1fr_1.1fr_1.3fr]">
        <div>
          <span className="inline-block rounded-lg bg-white p-2"><img src={logo} alt="AAA Technologies" className="h-11 w-auto" /></span>
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-muted">{company.description}</p>
          <ul className="mt-6 flex gap-2" aria-label="Official social profiles">
            {SOCIAL.map(([n, h, d]) => <li key={n}><a href={h} target="_blank" rel="noreferrer" aria-label={`AAA Technologies on ${n}`} className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-muted transition hover:border-cyan/60 hover:text-cyan"><svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true"><path d={d} /></svg></a></li>)}
          </ul>
        </div>
        <nav aria-label="Footer navigation"><h4 className={head}>Navigate</h4><ul className="space-y-2.5 text-[14px]">{navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }} className={link}>{l.label}</a></li>)}</ul></nav>
        <div><h4 className={head}>Audit services</h4><ul className="space-y-2.5 text-[14px]">{offerings.map((o) => <li key={o.id}><a href="#audit" onClick={(e) => { e.preventDefault(); scrollToId('audit') }} className={link}>{o.title}</a></li>)}</ul></div>
        <div><h4 className={head}>Solutions</h4><ul className="space-y-2.5 text-[14px]">{capabilities.map((c) => <li key={c.id}><a href="#solutions" onClick={(e) => { e.preventDefault(); scrollToId('solutions') }} className={link}>{c.name}</a></li>)}<li className="pt-1 text-[12px] text-muted/70">{auditDomains.length} technical audit domains</li></ul></div>
        <div className="text-[14px]">
          <h4 className={head}>Contact</h4>
          <p className="leading-relaxed text-muted">{company.address}</p>
          <p className="mt-3"><a className={link} href={company.phoneHref}>{company.phone}</a></p>
          <p><a className={link} href={`mailto:${company.email}`}>{company.email}</a></p>
          <p className="mt-3"><a className="font-semibold text-white hover:underline" href={company.website} target="_blank" rel="noreferrer">www.aaatechnologies.co.in ↗</a></p>
        </div>
      </div>
      <div className="border-t hair px-5 py-5 text-center font-mono text-[11px] tracking-wide text-muted/80">
        © {new Date().getFullYear()} {company.legal}. All rights reserved. · Design concept, not the production website. Visualisations use illustrative data.
      </div>
    </footer>
  )
}
