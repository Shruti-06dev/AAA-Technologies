import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../../data/content'
import { Reveal } from '../common/ui'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = testimonials.length
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000)
    return () => clearInterval(t)
  }, [paused, n])

  return (
    <section id="clients" className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <Reveal className="grid overflow-hidden rounded-xl border border-[var(--color-line)] shadow-[0_20px_60px_-35px_rgba(53,38,143,.4)] lg:grid-cols-[1fr_1.6fr]" >
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1a1040] to-[#35268F] p-8 text-white">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[.22em] text-indigo-200">Client Voices</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.02em]">What Our Clients Say</h2>
            </div>
            <div className="relative mt-8 flex gap-2">
              <button aria-label="Previous testimonial" onClick={() => setI((i + n - 1) % n)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/15"><ChevronLeft size={18} /></button>
              <button aria-label="Next testimonial" onClick={() => setI((i + 1) % n)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/15"><ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="p-8 sm:p-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <Quote size={34} className="text-leaf/40" aria-hidden="true" />
            <div className="grid" aria-live={paused ? 'polite' : 'off'}>
              {testimonials.map((q, k) => (
                <div key={k} aria-hidden={k !== i} className={`col-start-1 row-start-1 transition-all duration-500 ${k === i ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-4 opacity-0'}`}>
                  <p className="mt-4 text-lg font-medium italic leading-relaxed text-slate-700 sm:text-xl">“{q.text}”</p>
                  <p className="mt-6 font-semibold text-ink">{q.role}</p>
                  <p className="text-sm font-bold uppercase tracking-wide text-leaf">{q.company}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              {testimonials.map((_, k) => <button key={k} aria-label={`Show testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? 'w-8 bg-brand' : 'w-2 bg-slate-300'}`} />)}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
