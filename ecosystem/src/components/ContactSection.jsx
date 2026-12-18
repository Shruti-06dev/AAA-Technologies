import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Thread, { curve } from './Thread'
import { Reveal } from './ui'
import { company } from '../data/services'
import { useReducedMotion } from 'framer-motion'

// Threads converging on a single point: the visitor
const SRC = [[60, 60], [60, 330], [300, 20], [900, 20], [1140, 60], [1140, 330], [300, 380], [900, 380]]

export default function ContactSection() {
  const reduce = useReducedMotion()
  const mail = (subject) => `mailto:${company.email}?subject=${encodeURIComponent(subject)}`
  const items = [
    [Phone, 'Phone', company.phone, company.phoneHref],
    [Mail, 'Email', company.email, `mailto:${company.email}`],
    [MapPin, 'Office', company.address, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('AAA Technologies Solaris 1 Saki Vihar Road Andheri East Mumbai')],
  ]
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-obsidian py-24 lg:py-32">
      <svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full opacity-70" aria-hidden="true">
        {SRC.map((p, i) => <Thread key={i} id={`c-${i}`} d={curve(p, [600, 200], i % 2 ? 0.2 : -0.2)} color={i % 3 === 0 ? '#8B7BFF' : i % 3 === 1 ? '#3978FF' : '#00D5FF'} particles={2} dur={5 + i * 0.5} animate={!reduce} />)}
      </svg>
      <div className="absolute left-1/2 top-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-obsidian/85 blur-3xl" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="mb-6 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.28em] text-cyan"><span className="h-px w-10 bg-cyan/60" aria-hidden="true" />Contact<span className="h-px w-10 bg-cyan/60" aria-hidden="true" /></p>
          <h2 className="font-display text-[clamp(32px,5.4vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em] text-metal">Your Digital Infrastructure Deserves <span className="text-cyan-grad">Stronger Protection.</span></h2>
          <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[18px]">Partner with AAA Technologies for cybersecurity auditing, IT assurance, infrastructure assessment, and compliance expertise.</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={mail('Discuss Your Requirements')} className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan px-7 py-4 text-[15px] font-semibold text-obsidian transition hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-10px_rgba(0,213,255,.8)] sm:w-auto">Discuss Your Requirements <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href={mail('Request an Audit')} className="inline-flex w-full items-center justify-center rounded-xl border border-white/25 bg-obsidian/60 px-7 py-4 text-[15px] font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan/60 sm:w-auto">Request an Audit</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-16">
          <ul className="grid overflow-hidden rounded-2xl border hair bg-surface/80 text-left backdrop-blur md:grid-cols-3 md:divide-x md:divide-[var(--color-line)]">
            {items.map(([I, k, v, h]) => (
              <li key={k} className="border-b hair last:border-0 md:border-b-0">
                <a href={h} target={k === 'Office' ? '_blank' : undefined} rel="noreferrer" className="flex h-full items-start gap-4 p-5 transition-colors hover:bg-white/[.04]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan/25 bg-cyan/10 text-cyan"><I size={18} aria-hidden="true" /></span>
                  <span className="min-w-0"><span className="block font-mono text-[10.5px] uppercase tracking-[.2em] text-muted">{k}</span><span className="mt-1 block break-words text-[14px] leading-relaxed text-ink">{v}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
