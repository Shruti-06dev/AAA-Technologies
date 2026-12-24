import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { sentinelServices as services, serviceSlugs } from '../../data/siteContent'
import { ViewLink } from '../layout/PageShell'
import { useTabSelect } from '../../hooks/useTabSelect'
import { SectionHeading, Reveal } from '../common/ui'

export default function ServicesTabs() {
  const [idx, setIdx] = useState(0)
  const tabRefs = useRef([])
  useTabSelect('services', setIdx)
  const cur = services[idx]

  const onKeyDown = (i, e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + services.length) % services.length
    setIdx(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="services" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="What we do" title={<>Cyber security and IT audit <span className="text-grad">services we offer.</span></>} sub="From checking for vulnerabilities to building full governance frameworks, we cover every layer of IT security and assurance." />

        <Reveal className="mt-10 grid gap-6 lg:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label="Services" className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {services.map((s, i) => {
              const on = i === idx
              return (
                <button key={s.id} ref={(el) => { tabRefs.current[i] = el }} role="tab" aria-selected={on} tabIndex={on ? 0 : -1}
                  onClick={() => setIdx(i)} onKeyDown={(e) => onKeyDown(i, e)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] font-semibold transition-all ${on ? 'glass border-[var(--color-line)] bg-[#f3f1fc] text-ink' : 'border-transparent text-slate-600 hover:bg-tint/60'}`}>
                  <span className={`font-mono text-xs ${on ? 'text-brand' : 'text-slate-400'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="whitespace-nowrap lg:whitespace-normal">{s.title}</span>
                </button>
              )
            })}
          </div>

          <div role="tabpanel" className="glass min-h-[280px] rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                <h3 className="text-2xl font-bold text-ink">{cur.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-slate-600">{cur.desc}</p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[.2em] text-slate-400">Audit areas</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {cur.areas.map((a) => (
                    <li key={a} className="flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-3.5 py-1.5 text-[13px] font-semibold text-ink">
                      <Check size={14} className="text-leaf" /> {a}
                    </li>
                  ))}
                </ul>
                <ViewLink to={`services/${serviceSlugs[idx]}`} className="btn-primary mt-7 inline-block rounded-lg px-5 py-3 text-sm font-bold text-white">See how it works →</ViewLink>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
