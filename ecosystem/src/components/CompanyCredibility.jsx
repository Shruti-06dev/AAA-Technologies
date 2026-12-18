import { BadgeCheck } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { clients, credentials, engagements, regulators } from '../data/services'

export default function CompanyCredibility() {
  const loop = [...clients, ...clients]
  return (
    <section id="company" className="relative isolate overflow-hidden bg-surface py-24 lg:py-32">
      <div className="absolute -left-32 top-10 -z-10 h-[460px] w-[460px] rounded-full bg-violet/15 blur-[150px]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead index="09" label="Company" title={<>Independent Assurance. <span className="text-cyan-grad">Enterprise Confidence.</span></>} sub="AAA Technologies is an IT audit and cyber security audit firm based in Mumbai. It is listed on the NSE and BSE and focuses on IT systems audit, cyber security audit, IT governance and compliance." />
            <Reveal delay={0.1} className="mt-8">
              <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[.22em] text-muted">Regulatory frameworks we audit against</p>
              <ul className="flex flex-wrap gap-2">{regulators.map((r) => <li key={r} className="rounded-lg border border-line bg-white/[.03] px-3 py-1.5 font-mono text-[12px] text-ink/90">{r}</li>)}</ul>
            </Reveal>
          </div>

          <div>
            <Reveal className="panel overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b hair bg-white/[.03] px-5 py-3"><p className="font-mono text-[11px] uppercase tracking-[.2em] text-muted">Credential registry</p><p className="font-mono text-[10px] uppercase tracking-[.14em] text-ok">Per official website</p></div>
              <ul className="divide-y divide-[var(--color-line)]">
                {credentials.map((c) => (
                  <li key={c.v} className="grid items-start gap-1 px-5 py-4 sm:grid-cols-[120px_1fr] sm:gap-5">
                    <span className="pt-0.5 font-mono text-[10.5px] uppercase tracking-[.18em] text-cyan">{c.k}</span>
                    <span><span className="flex items-center gap-2 font-display text-[18px] font-medium tracking-tight text-white"><BadgeCheck size={16} className="text-ok" aria-hidden="true" />{c.v}</span><span className="mt-0.5 block text-[13.5px] text-muted">{c.d}</span></span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="mt-6 rounded-3xl border hair p-6 sm:p-7">
              <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[.22em] text-muted">Selected engagements</p>
              <ul className="grid gap-3 sm:grid-cols-2">{engagements.map((e) => <li key={e} className="flex gap-3 text-[14px] leading-snug text-ink/90"><i className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />{e}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mt-20 bg-white py-9" aria-label="Past and present empanelment">
        <p className="mb-6 text-center font-mono text-[11px] font-medium uppercase tracking-[.24em] text-slate-500">Past and present empanelment</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max items-center gap-14 hover:[animation-play-state:paused]" style={{ animation: 'marquee 50s linear infinite' }}>
            {loop.map((c, i) => <img key={i} src={`/img/clients/${c}.png`} alt="" loading="lazy" className="h-12 w-auto object-contain" />)}
          </div>
        </div>
      </div>
    </section>
  )
}
