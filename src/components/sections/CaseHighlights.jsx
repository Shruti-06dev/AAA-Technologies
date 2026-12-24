import { SectionHeading, Reveal, Tilt } from '../common/ui'
import { cases, facts } from '../../data/content'

// Track-record figures come from the shared facts, so they match the rest of the page.
const trackRecord = [[`${facts.yearsPlus}+`, 'Years in Business'], [`${facts.industries}+`, 'Industries Served'], [`${facts.organisations}+`, 'Organisations Protected']]

export default function CaseHighlights() {
  return (
    <section id="cases" className="bg-tint/60 py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="Proven At Scale" title={<>Work trusted by <span className="text-grad">government and banks.</span></>} sub="Selected engagements, described without client names." />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 0.08}>
              <Tilt className="h-full" max={10}>
                <div className="depth-card h-full rounded-xl border border-[var(--color-line)] bg-white p-6">
                  <p className="text-4xl font-extrabold tracking-tight text-brand">{c.value}</p>
                  <p className="mt-2 text-sm font-medium leading-snug text-slate-600">{c.label}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </ul>
        <div className="mt-16 text-center">
          <p className="eyebrow">Our Track Record</p>
          <h3 className="mx-auto mt-3 max-w-3xl text-2xl font-extrabold leading-tight text-ink sm:text-3xl">Numbers that reflect 25+ years of focused work in Cyber Security audit.</h3>
          <dl className="mx-auto mt-8 grid max-w-3xl divide-y divide-[var(--color-line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {trackRecord.map(([v, l]) => (
              <Reveal key={l} className="px-4 py-5">
                <dt className="text-4xl font-extrabold tracking-tight text-brand">{v}</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-500">{l}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
