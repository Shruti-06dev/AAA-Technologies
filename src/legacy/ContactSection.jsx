import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { company } from '../data/content'
import { Reveal } from '../components/common/ui'

export default function ContactSection() {
  const mail = `mailto:${company.email}`
  const items = [
    [Phone, 'Phone', company.phone, company.phoneHref],
    [Mail, 'Email', company.email, mail],
    [MapPin, 'Office', company.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('AAA Technologies Solaris 1 Saki Vihar Road Andheri East Mumbai')}`],
  ]
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-[#1a1040] via-[#251b64] to-[#35268F] py-12 text-white lg:py-14">
      <div className="absolute inset-x-0 top-0 flex h-1" aria-hidden="true"><i className="flex-1 bg-[#e2262b]" /><i className="flex-1 bg-[#008253]" /><i className="flex-1 bg-[#4a5bd6]" /></div>
      <div className="relative mx-auto grid max-w-none items-center gap-8 px-[clamp(1.125rem,4.5vw,5.5rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <Reveal>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[.22em] text-indigo-200">Contact</p>
          <h2 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl">Ready to know where your security stands?</h2>
          <p className="mt-3 max-w-xl text-base text-indigo-100/80">Our CERT-In empanelled team tailors every engagement to your industry and the regulators you report to.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={`${mail}?subject=Security%20Assessment%20Request`} className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-[#35268F] transition hover:-translate-y-0.5">Talk to Our Team <ArrowRight size={18} /></a>
            <a href={company.phoneHref} className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">Call Us</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="divide-y divide-white/15 overflow-hidden rounded-lg border border-white/15 bg-white/5">
            {items.map(([I, k, v, h]) => (
              <li key={k}>
                <a href={h} target={k === 'Office' ? '_blank' : undefined} rel="noreferrer" className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-white/5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10 text-indigo-100"><I size={17} aria-hidden="true" /></span>
                  <span className="min-w-0"><span className="block font-mono text-[11px] uppercase tracking-[.2em] text-indigo-200/70">{k}</span><span className="mt-0.5 block break-words text-sm leading-relaxed text-white">{v}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
