import { Check } from 'lucide-react'
import { engagementModels, engagementCompare, engagementStart } from '../../data/siteContent'
import { SectionHeading, Reveal } from '../common/ui'
import { ViewLink } from '../layout/PageShell'

export function CompareTable() {
  return (
    <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-[#f3f1fc] text-ink">
                      <th scope="col" className="px-4 py-3"><span className="sr-only">Criteria</span></th>
                      {engagementCompare.cols.map((c) => <th key={c} scope="col" className="px-4 py-3 font-bold">{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {engagementCompare.rows.map(([k, ...cells]) => (
                      <tr key={k} className="border-t border-[var(--color-line)]">
                        <th scope="row" className="px-4 py-3 font-semibold text-brand">{k}</th>
                        {cells.map((c, i) => <td key={i} className="px-4 py-3 text-slate-600">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
  )
}

export default function EngagementModels() {
  return (
    <section id="engagement" className="bg-[#fbfaff] py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="Engagement models" title={<>Work with us the way <span className="text-grad">your organisation buys.</span></>} sub="Through a tender, a fixed project, dedicated professionals, or a single annual programme." />

        <Reveal className="mt-10 grid gap-5 lg:grid-cols-3">
          {engagementModels.map((m) => (
            <div key={m.title} className="glass flex flex-col gap-3 rounded-2xl p-7" style={m.featured ? { boxShadow: '0 0 0 2px #5240e0' } : undefined}>
              <h3 className="text-xl font-bold text-ink"><ViewLink to={`engagement/${m.slug}`} className="hover:text-brand">{m.title}</ViewLink></h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{m.desc}</p>
              <ul className="mt-1 space-y-2">
                {m.points.map((p) => <li key={p} className="flex items-start gap-2 text-[14.5px] text-ink"><Check size={16} className="mt-0.5 shrink-0 text-leaf" /> {p}</li>)}
              </ul>
            </div>
          ))}
        </Reveal>

        <div id="engagement-compare" className="mt-14 scroll-mt-32">
          <SectionHeading eyebrow="Compare" title="Which model fits?" />
          <Reveal className="mt-6 overflow-x-auto rounded-2xl border border-[var(--color-line)] bg-white">
            <CompareTable />
          </Reveal>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="How we start" title="From first call to kickoff" />
          <Reveal as="ol" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {engagementStart.map(([t, d], i) => (
              <li key={t} className="rounded-xl border border-[var(--color-line)] bg-white p-4">
                <span className="font-mono text-[11px] font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span>
                <b className="block text-[15px] text-ink">{t}</b>
                <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">{d}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
