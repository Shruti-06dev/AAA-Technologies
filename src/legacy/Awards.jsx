import { ArrowUpRight } from 'lucide-react'
import { awards, company } from '../data/content'
import { SectionHeading, Reveal, Tilt } from '../components/common/ui'

export default function Awards() {
  return (
    <section id="awards" className="bg-tint/60 py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading align="center" eyebrow="Recognition" title="Awards & Achievements" sub="Over two decades of consistent recognition from industry bodies and government organisations." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <Tilt className="h-full" max={9}><article className="depth-card group h-full overflow-hidden rounded-lg border border-[var(--color-line)] bg-white transition-colors hover:border-brand/40">
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-white">
                  <img src={`/img/awards/${a.img}`} alt={a.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink shadow">{a.year}</span>
                </div>
                <div className="border-t border-[var(--color-line)] p-4">
                  <h3 className="text-[15px] font-semibold leading-snug text-ink">{a.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{a.desc}</p>
                </div>
              </article></Tilt>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center"><a href={`${company.website}about/awards-achievements`} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold">View All Awards &amp; Achievements <ArrowUpRight size={16} /></a></div>
      </div>
    </section>
  )
}
