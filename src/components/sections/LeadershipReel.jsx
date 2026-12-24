import { Check } from 'lucide-react'
import { leaders } from '../../data/content'
import { SectionHeading, Reveal } from '../common/ui'
import { ViewLink, card } from '../layout/PageShell'

export function LeaderCards({ items }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((l) => (
        <Reveal key={l.name} as="article" className={`${card} grid items-start gap-5 sm:grid-cols-[150px_1fr] lg:min-h-[390px]`}>
          <img
            src={l.image}
            alt={l.name}
            loading="lazy"
            className="h-44 w-36 rounded-xl bg-tint object-cover object-top"
          />
          <div>
            <h3 className="text-lg font-bold text-ink">{l.name}</h3>
            <p className="text-sm font-semibold text-brand">{l.role}</p>
            {l.experience && <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{l.experience}</p>}
            {l.qualifications && <p className="mt-2 text-[13px] font-semibold text-ink">{l.qualifications}</p>}
            {l.bullets?.length > 0 && (
              <ul className="mt-3 space-y-2">
                {l.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-slate-600">
                    <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export default function LeadershipReel() {
  const loop = [...leaders, ...leaders]
  return (
    <section id="leadership" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading align="center" eyebrow="Our leadership" title="The people who lead AAA Technologies" sub="Decades of hands-on experience in IT audit and information security." />
        <Reveal className="mt-8">
          <div className="reel">
            <ul className="reel-track">
              {loop.map((p, idx) => {
                const dup = idx >= leaders.length
                return (
                  <li key={`${p.name}-${idx}`} aria-hidden={dup || undefined}>
                    <figure className="pp e-ex" tabIndex={dup ? -1 : 0}>
                      <span className="ph"><img src={p.image} alt={dup ? '' : p.name} loading="lazy" /></span>
                      <figcaption>
                        <em>{p.role}</em>
                        <b>{p.name}</b>
                        <i className="bar" />
                      </figcaption>
                    </figure>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
        <p className="mt-8 text-center"><ViewLink to="about/management" className="btn-ghost inline-block rounded-md px-7 py-3 text-sm font-semibold">Meet the Full Team</ViewLink></p>
      </div>
    </section>
  )
}
