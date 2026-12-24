import { ArrowUpRight } from 'lucide-react'
import { company, investorLinks } from '../../data/content'
import { openView, viewHref } from '../../hooks/useRouter'
import { investorPages } from '../../data/siteContent'
import { Icon, Reveal } from '../common/ui'

const chips = ['NSE', 'BSE']

export default function InvestorStrip({ light = false }) {
  return (
    <section id="investors" aria-label="Investor information" className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <Reveal>
          <div className={`relative overflow-hidden rounded-2xl border p-6 sm:p-8 lg:p-10 ${light ? 'border-[var(--color-line)] bg-gradient-to-br from-[#f1eeff] to-[#e9f6f0] text-ink shadow-[0_14px_30px_-18px_rgba(30,22,100,.22)]' : 'border-white/15 bg-gradient-to-br from-[#0d0830] to-[#1a1050] text-white shadow-[0_1px_2px_rgba(26,16,64,.1),0_16px_40px_-16px_rgba(26,16,64,.5),0_40px_80px_-40px_rgba(53,38,143,.4)]'}`}>
            <div className="absolute inset-0 opacity-30" aria-hidden="true" style={{ backgroundImage: light ? 'linear-gradient(rgba(30,22,100,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30,22,100,.06) 1px, transparent 1px)' : 'linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '48px 48px', maskImage: 'radial-gradient(ellipse at 20% 30%, #000 10%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 20% 30%, #000 10%, transparent 70%)' }} />
            {!light && <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#4a3bc0]/40 blur-[110px]" aria-hidden="true" />}
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
              <div>
                <p className={`mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.22em] ${light ? 'text-brand' : 'text-indigo-200'}`}>
                  <span className="flex h-2.5 gap-0.5" aria-hidden="true"><i className="w-2.5 bg-[#e2262b]" /><i className="w-2.5 bg-[#008253]" /><i className="w-2.5 bg-[#4a5bd6]" /></span>
                  Investor Relations
                </p>
                <h2 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl">Listed on NSE and BSE <span className={light ? 'text-grad' : 'text-[#a99bff]'}>main boards.</span></h2>
                <p className={`mt-3 max-w-md text-[15px] leading-relaxed ${light ? 'text-slate-600' : 'text-indigo-100/75'}`}>Public listing means full financial transparency. Results, reports and governance documents are open to every investor.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <li key={c} className={`flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-widest ${light ? 'border-emerald-600/35 bg-emerald-600/10 text-leaf' : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'}`}><i className={`pulse-dot h-1.5 w-1.5 rounded-full ${light ? 'bg-leaf' : 'bg-emerald-400'}`} aria-hidden="true" />{c} · Listed</li>
                  ))}
                  <li className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-widest ${light ? 'border-[var(--color-line)] bg-[#f3f1fc] text-brand' : 'border-white/15 bg-white/5 text-indigo-100/80'}`}>Since 28 Nov 2022</li>
                </ul>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {investorLinks.map((l) => (
                  <li key={l.path}>
                    <a href={light ? viewHref(investorPages[l.path]) : company.website + l.path} {...(light ? { onClick: (e) => { e.preventDefault(); openView(investorPages[l.path]) } } : { target: '_blank', rel: 'noreferrer' })} className={`group flex h-[72px] items-center gap-3 rounded-xl border px-4 outline-none transition duration-300 hover:-translate-y-0.5 focus-visible:ring-2 ${light ? 'border-[var(--color-line)] bg-white text-ink hover:border-brand/40 hover:bg-[#f3f1fc] focus-visible:ring-brand' : 'border-white/10 bg-white/[.05] hover:border-indigo-300/40 hover:bg-white/[.09] focus-visible:ring-indigo-300'}`}>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${light ? 'bg-brand/10 text-brand' : 'bg-white/10 text-indigo-100'}`}><Icon name={l.icon} size={17} /></span>
                      <span className="flex-1 text-[14px] font-semibold leading-tight">{l.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" className={`transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${light ? 'text-brand' : 'text-indigo-200/70 group-hover:text-white'}`} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
