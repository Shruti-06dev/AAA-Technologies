import { Check } from 'lucide-react'
import { aiHeading, aiSteps, aiServices } from '../data/siteContent'
import { SectionHeading, Reveal } from '../components/common/ui'
import { ViewLink } from '../components/layout/PageShell'

export default function AiAssurance() {
  return (
    <section id="ai" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow={aiHeading.eyebrow} title={<>Cyber security <span className="text-grad">through AI.</span></>} sub={aiHeading.sub} />

        <Reveal className="mt-10 grid gap-5 md:grid-cols-3">
          {aiSteps.map((s) => (
            <div key={s.n} className="glass rounded-2xl p-6" style={{ borderTop: `4px solid ${s.color}` }}>
              <p className="font-mono text-xs font-semibold" style={{ color: s.color }}>{s.n}</p>
              <h3 className="mt-2 text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </Reveal>

        <div id="ai-services" className="mt-14 scroll-mt-32">
          <SectionHeading eyebrow="Four AI-led services" title="What's new" />
          <Reveal className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {aiServices.map((s) => (
              <div key={s.title} className="depth-card rounded-2xl border border-[var(--color-line)] bg-white p-6 transition-colors hover:bg-tint">
                <h3 className="text-lg font-bold text-ink"><ViewLink to={`ai-assurance/${s.slug}`} className="hover:text-brand">{s.title}</ViewLink></h3>
                <p className="mt-2 text-[14px] text-slate-600">{s.desc}</p>
                <ul className="mt-3 space-y-1.5">
                  {s.points.map((p) => <li key={p} className="flex items-start gap-2 text-[13.5px] text-slate-600"><Check size={15} className="mt-0.5 shrink-0 text-leaf" /> {p}</li>)}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#1A1040] p-8 text-white">
          <div>
            <h3 className="text-2xl font-bold">See AI assurance on your environment</h3>
            <p className="mt-1.5 text-indigo-100/70">A pilot scoped to one application or business unit.</p>
          </div>
          <ViewLink to="contact" query={{ service: 'Annual AI-Led Cyber Assurance' }} className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#35268F] transition-transform hover:-translate-y-0.5">Request a Pilot</ViewLink>
        </Reveal>
      </div>
    </section>
  )
}
