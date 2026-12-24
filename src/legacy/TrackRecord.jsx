import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { stats } from '../data/content'
import { SectionHeading, Reveal } from '../components/common/ui'

function Counter({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setN(to); return }
    const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref} className="tabular-nums">{n}+</span>
}

export default function TrackRecord() {
  return (
    <section id="track" className="relative overflow-hidden bg-white py-12 lg:py-16">
      <div className="absolute inset-0 bg-center bg-no-repeat opacity-[.07]" style={{ backgroundImage: "url('/img/map.png')", backgroundSize: '70% auto' }} aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 text-center lg:px-8">
        <SectionHeading align="center" eyebrow="Our Track Record" title={<>Numbers that reflect more than two decades of focused work in <span className="text-grad">Cyber Security audit.</span></>} className="max-w-3xl" />
        <div className="mt-10 grid divide-y divide-[var(--color-line)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.12} className="px-4 py-6 md:py-2">
              <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(53,38,143,.1)" strokeWidth="2" /><motion.circle cx="50" cy="50" r="46" fill="none" stroke="url(#tr-grad)" strokeWidth="3" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 5px rgba(74,59,192,.6))" }} initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.82 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.2 + i * 0.15, ease: "easeOut" }} /><defs><linearGradient id="tr-grad"><stop offset="0" stopColor="#35268F" /><stop offset="1" stopColor="#008253" /></linearGradient></defs></svg>
                <p className="text-4xl font-extrabold tracking-tighter text-brand sm:text-5xl"><Counter to={s.value} /></p>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-600">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
