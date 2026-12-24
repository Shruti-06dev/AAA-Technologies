import { ArrowUpRight } from 'lucide-react'
import { leaders, company } from '../data/content'
import { SectionHeading, Reveal } from '../components/common/ui'

export default function Leadership() {
  return (
    <section id="leadership" className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading align="center" eyebrow="Our Leadership" title="The People Who Lead AAA Technologies" sub="Our leadership team brings decades of hands-on experience in IT audit and information security." />
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {leaders.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="group h-full rounded-lg border border-[var(--color-line)] bg-white p-4 text-center transition-colors hover:border-brand/40">
                <div className="mx-auto h-24 w-24 overflow-hidden rounded-full ring-2 ring-brand/15 transition group-hover:ring-brand/50"><img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110" /></div>
                <h3 className="mt-3 text-[13.5px] font-semibold leading-tight text-ink">{p.name}</h3>
                <p className="mt-1.5 text-[11px] font-bold uppercase leading-tight tracking-wider text-leaf">{p.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center"><a href={`${company.website}about/management`} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold">Meet the Full Team <ArrowUpRight size={16} /></a></div>
      </div>
    </section>
  )
}
