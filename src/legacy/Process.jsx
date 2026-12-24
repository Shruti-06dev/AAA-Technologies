import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { SectionHeading, Reveal, Tilt } from '../components/common/ui'
import { process } from '../data/content'

// Scroll-driven: a shield travels along the track as the section scrolls, lighting each step it reaches.
export default function Process() {
  const list = useRef(null)
  const [reached, setReached] = useState(0)
  const last = process.length - 1
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.8', 'end 0.55'] })
  const prog = useSpring(scrollYProgress, { stiffness: 110, damping: 24 })
  const left = useTransform(prog, (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`)
  useMotionValueEvent(prog, 'change', (v) => setReached(Math.max(0, Math.min(last, Math.floor(v * last + 0.08)))))

  return (
    <section id="process" className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="How It Works" title={<>How an audit with us <span className="text-grad">actually runs.</span></>} sub="A clear four-step engagement, so you always know what happens next." />

        <div className="relative mt-10 hidden h-12 lg:block" aria-hidden="true">
          <div className="absolute inset-y-0 left-[calc((100%-4.5rem)/8)] right-[calc((100%-4.5rem)/8)]">
            <span className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-[var(--color-line)]" />
            <motion.span className="absolute left-0 right-0 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-gradient-to-r from-brand to-leaf" style={{ scaleX: prog }} />
            <motion.span className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-[0_0_0_6px_rgba(53,38,143,.12),0_12px_28px_-8px_rgba(53,38,143,.7)]" style={{ left }}>
              <ShieldCheck size={20} />
            </motion.span>
          </div>
        </div>

        <ol ref={list} className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
          {process.map((st, i) => {
            const on = i <= reached
            return (
              <Reveal as="li" key={st.title} delay={i * 0.1}>
                <Tilt className="h-full">
                  <div className={`depth-card h-full rounded-xl border bg-white p-6 transition-all duration-500 ${on ? 'border-brand/40 shadow-[0_22px_50px_-28px_rgba(53,38,143,.55)]' : 'border-[var(--color-line)]'}`}>
                    <span className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 font-mono text-sm font-bold transition-colors duration-500 ${on ? 'bg-brand text-white' : 'bg-brand/10 text-brand'}`}>{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-lg font-semibold text-ink">{st.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{st.desc}</p>
                  </div>
                </Tilt>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
