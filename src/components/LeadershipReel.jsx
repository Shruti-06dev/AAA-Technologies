import { leaders } from '../data/content'
import { SectionHeading, Reveal } from './ui'
import { ViewLink } from './PageShell'

const roleKey = (role) => {
  const r = role.toLowerCase()
  if (r.includes('independent')) return 'e-in'
  if (r.includes('promoter')) return 'e-pr'
  return 'e-ex'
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
                    <figure className={`pp ${roleKey(p.role)}`} tabIndex={dup ? -1 : 0}>
                      <span className="ph"><img src={`/img/team/${p.img}`} alt={dup ? '' : p.name} loading="lazy" /></span>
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
          <p className="reel-legend" aria-hidden="true">
            <span className="e-ex"><i />Executive</span>
            <span className="e-in"><i />Independent</span>
            <span className="e-pr"><i />Promoter</span>
          </p>
        </Reveal>
        <p className="mt-8 text-center"><ViewLink page="about/management" className="btn-ghost inline-block rounded-md px-7 py-3 text-sm font-semibold">Meet the Full Team</ViewLink></p>
      </div>
    </section>
  )
}
