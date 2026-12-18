import { Building2, GraduationCap, HeartPulse, Landmark, ShoppingCart, Store, TrendingUp, Truck, Umbrella, Zap } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { industries } from '../data/services'

const ICONS = { Landmark, Building2, TrendingUp, Umbrella, HeartPulse, ShoppingCart, Zap, GraduationCap, Store, Truck }
// Bento sizing for the first tiles; the rest are single cells
const SPAN = ['md:col-span-2 md:row-span-2', '', '', 'md:col-span-2', '', '', '', 'md:col-span-2', '', '']

// A tile whose border light follows the cursor
function Tile({ item, i }) {
  const I = ICONS[item.icon]
  const big = i === 0
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Reveal delay={(i % 4) * 0.06} className={SPAN[i]}>
      <div tabIndex={0} onPointerMove={onMove} className="group relative flex h-full min-h-[170px] flex-col justify-between overflow-hidden rounded-2xl border hair bg-surface/80 p-5 outline-none transition-colors duration-300 hover:border-cyan/40 focus-visible:border-cyan/60 sm:p-6" style={{ '--mx': '50%', '--my': '50%' }}>
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" style={{ background: 'radial-gradient(260px circle at var(--mx) var(--my), rgba(0,213,255,.14), transparent 65%)' }} aria-hidden="true" />
        <svg className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 text-cyan opacity-[.07] transition-opacity group-hover:opacity-[.18]" viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 50h30l10-20h20l10 20h30M30 50v30M70 50v30M40 30V0M60 30V0" /><circle cx="30" cy="50" r="3" /><circle cx="70" cy="50" r="3" /></svg>
        <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/25 bg-cyan/10 text-cyan transition-transform duration-300 group-hover:-translate-y-0.5"><I size={21} aria-hidden="true" /></span>
        <div className="relative mt-8">
          <h3 className={`font-display font-semibold leading-snug tracking-tight text-white ${big ? 'text-3xl' : 'text-[18px]'}`}>{item.label}</h3>
          <p className={`mt-2 leading-relaxed text-muted ${big ? 'max-w-sm text-[15px]' : 'text-[13px]'}`}>{item.note}</p>
        </div>
      </div>
    </Reveal>
  )
}

export default function Industries() {
  return (
    <section id="industries" className="relative isolate overflow-hidden bg-obsidian py-24 lg:py-32">
      <div className="techgrid absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(ellipse_at_50%_40%,#000_10%,transparent_70%)]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead index="08" label="Industries" title={<>Supporting Security Across <span className="text-cyan-grad">Critical Industries.</span></>} sub="Different sectors answer to different regulators and run different estates. The audit approach adapts to both." />
        <div className="mt-14 grid auto-rows-fr grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {industries.map((it, i) => <Tile key={it.label} item={it} i={i} />)}
        </div>
      </div>
    </section>
  )
}
