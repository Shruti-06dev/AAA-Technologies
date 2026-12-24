import { useEffect, useState } from 'react'
import { process } from '../../data/content'
import { SectionHeading, Reveal } from '../common/ui'

export default function ProcessStepper() {
  const [cur, setCur] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (!document.hidden) setCur((c) => (c + 1) % process.length)
    }, 2800)
    return () => clearInterval(id)
  }, [paused])

  const pct = (90 * cur) / (process.length - 1)

  return (
    <section id="process" className="bg-[#fbfaff] py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading align="center" eyebrow="How it works" title={<>How an audit with us <span className="text-grad">actually runs.</span></>} sub="A clear four-step engagement, so you always know what happens next." />

        <Reveal>
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative mt-10">
            <div className="absolute left-[5%] right-[5%] top-[27px] hidden h-0.5 bg-[var(--color-line)] md:block" aria-hidden="true" />
            <div className="absolute left-[5%] top-[27px] hidden h-0.5 bg-gradient-to-r from-brand to-leaf transition-all duration-700 md:block" style={{ width: `${pct}%` }} aria-hidden="true" />
            <ol className="relative grid gap-6 md:grid-cols-4 md:gap-4">
              {process.map((st, i) => {
                const done = i < cur, active = i === cur
                return (
                  <li key={st.title} className="text-center">
                    <button type="button" onClick={() => setCur(i)} className="group w-full px-2 focus-visible:outline-none">
                      <span className={`relative z-10 mx-auto mb-4 flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 font-mono text-sm font-bold transition-all duration-300 ${active ? 'border-brand bg-brand text-white shadow-[0_0_0_8px_rgba(90,72,232,.16)]' : done ? 'border-leaf bg-white text-leaf' : 'border-[var(--color-line)] bg-white text-slate-500 group-hover:border-brand/50'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className={`text-lg font-bold ${active ? 'text-ink' : 'text-slate-700'}`}>{st.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{st.desc}</p>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
