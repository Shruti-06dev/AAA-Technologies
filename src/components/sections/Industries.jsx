import { industries } from '../../data/content'
import { Icon, SectionHeading, Reveal, Tilt } from '../common/ui'

export default function Industries() {
  return (
    <section id="industries" className="relative bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="Industries We Serve" title={<>We Work Across <span className="text-grad">12+ Industries</span></>} sub="Wherever RBI, SEBI, IRDAI, or MeitY sets the rules, we know the regulatory landscape." />
        <Reveal className="mt-8">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {industries.map((x) => (
              <li key={x.label}><Tilt className="h-full" max={14}><div className="depth-card group flex min-h-[112px] h-full flex-col items-center justify-center gap-3 rounded-xl border border-[var(--color-line)] bg-white p-4 text-center transition-colors hover:bg-tint">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white"><Icon name={x.icon} size={20} /></span>
                <span className="text-sm font-semibold text-ink">{x.label}</span>
              </div></Tilt></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
