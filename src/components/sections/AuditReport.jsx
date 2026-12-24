import { Check } from 'lucide-react'
import ReportMock from '../common/ReportMock'
import { SectionHeading, Reveal } from '../common/ui'

const points = [
  ['A clear picture of weak points', 'Findings are classified by severity so priorities are obvious.'],
  ['A practical plan to fix them', 'Exactly what to fix, and how, in language your teams can act on.'],
  ['Readiness to respond', 'An honest view of how prepared your organisation is today.'],
  ['Aligned to your regulators', 'Built around the expectations of RBI, SEBI, IRDAI and MeitY.'],
]

export default function AuditReport() {
  return (
    <section id="report" className="relative overflow-hidden bg-white py-12 lg:py-16">
      <div className="absolute -right-40 top-0 h-[460px] w-[460px] rounded-full bg-brand/[.06] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-none items-center gap-12 px-[clamp(1.125rem,4.5vw,5.5rem)] lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="What You Receive" title={<>A report your board can <span className="text-grad">act on.</span></>} sub="Every engagement ends with a structured report. The example on the right is illustrative sample data." />
          <ul className="mt-7 space-y-4">
            {points.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08}>
                <div className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf/10 text-leaf"><Check size={14} /></span>
                  <div><h3 className="font-semibold text-ink">{t}</h3><p className="text-sm text-slate-600">{d}</p></div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal><ReportMock /></Reveal>
      </div>
    </section>
  )
}
