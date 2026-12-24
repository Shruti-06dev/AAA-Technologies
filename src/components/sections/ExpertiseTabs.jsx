import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { expertise } from '../../data/siteContent'
import { useTabSelect } from '../../hooks/useTabSelect'
import { SectionHeading, Reveal } from '../common/ui'
import { ViewLink } from '../layout/PageShell'


// One practice's full detail. Used by the landing tabs and by /expertise/<id>.
export function PracticePanel({ cur, link = false }) {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[.2em] text-brand">{cur.kicker}</p>
                      <h3 className="mt-2 text-2xl font-bold text-ink">{cur.title}</h3>
                      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{cur.intro}</p>
      
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Standards we follow">
                        {cur.stds.map((s) => <li key={s} className="rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-[12.5px] font-medium text-[#524f78]">{s}</li>)}
                      </ul>
      
                      <p className="mt-6 font-mono text-[11px] uppercase tracking-[.2em] text-slate-400">Sub-services</p>
                      <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {cur.items.map(([t, d]) => (
                          <li key={t} className="rounded-xl border border-[var(--color-line)] bg-white p-4">
                            <b className="block text-[14.5px] text-ink">{t}</b>
                            <span className="mt-1 block text-[13px] leading-snug text-slate-600">{d}</span>
                          </li>
                        ))}
                      </ul>
      
                      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[.2em] text-slate-400">What you receive</p>
                          <ul className="mt-3 space-y-2">
                            {cur.dels.map((d) => <li key={d} className="flex items-start gap-2 text-[14px] text-ink"><Check size={16} className="mt-0.5 shrink-0 text-leaf" /> {d}</li>)}
                          </ul>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[.2em] text-slate-400">Methodology</p>
                          <ol className="mt-3 grid gap-2 sm:grid-cols-5">
                            {cur.steps.map(([t, d], n) => (
                              <li key={t} className="rounded-lg border border-[var(--color-line)] bg-[#faf9ff] p-3">
                                <span className="font-mono text-[11px] font-semibold text-brand">{String(n + 1).padStart(2, '0')}</span>
                                <b className="block text-[13px] text-ink">{t}</b>
                                <span className="block text-[12px] leading-snug text-slate-500">{d}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
      
                      <div className="mt-7 flex flex-wrap gap-3">
                <ViewLink to="contact" query={{ service: cur.label }} className="btn-primary rounded-lg px-5 py-3 text-sm font-bold text-white">{cur.cta}</ViewLink>
                {link && <ViewLink to={`expertise/${cur.id}`} className="btn-ghost rounded-lg bg-white px-5 py-3 text-sm font-bold">Open full page →</ViewLink>}
              </div>
                    
    </>
  )
}

export default function ExpertiseTabs() {
  const [idx, setIdx] = useState(0)
  const tabRefs = useRef([])
  useTabSelect('expertise', setIdx)
  const cur = expertise[idx]

  const onKeyDown = (i, e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + expertise.length) % expertise.length
    setIdx(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="expertise" className="bg-[#fbfaff] py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="Expertise" title={<>Deep expertise, built on <span className="text-grad">12,700+ real engagements.</span></>} sub="Choose a practice to see sub-services, the standards we follow, our methodology and what you receive." />

        <Reveal className="mt-10 grid gap-6 lg:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label="Practices" className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {expertise.map((p, i) => {
              const on = i === idx
              return (
                <button key={p.id} ref={(el) => { tabRefs.current[i] = el }} role="tab" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => setIdx(i)} onKeyDown={(e) => onKeyDown(i, e)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] font-semibold transition-all ${on ? 'glass border-[var(--color-line)] bg-[#f3f1fc] text-ink' : 'border-transparent text-slate-600 hover:bg-tint/60'}`}>
                  <span className={`font-mono text-xs ${on ? 'text-brand' : 'text-slate-400'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="whitespace-nowrap lg:whitespace-normal">{p.label}</span>
                </button>
              )
            })}
          </div>

          <div role="tabpanel" className="glass min-h-[280px] rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                <PracticePanel cur={cur} link />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
