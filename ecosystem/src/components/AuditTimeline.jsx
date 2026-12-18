import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Reveal, SectionHead } from './ui'
import { processStages } from '../data/services'

// Horizontal technical pathway: six nodes joined by a smooth curve
const PTS = processStages.map((_, i) => [90 + i * 204, i % 2 ? 150 : 90])
const PATH = PTS.reduce((d, [x, y], i) => {
  if (i === 0) return `M${x} ${y}`
  const [px, py] = PTS[i - 1], mx = (px + x) / 2
  return `${d} C${mx} ${py} ${mx} ${y} ${x} ${y}`
}, '')

function Pathway({ active, progress }) {
  return (
    <svg viewBox="0 0 1200 260" className="h-auto w-full" role="img" aria-label={`Audit pathway, stage ${active + 1} of ${processStages.length}: ${processStages[active].title}`}>
      <path d={PATH} fill="none" stroke="#91A0B5" strokeOpacity=".22" strokeWidth="2" />
      <motion.path d={PATH} fill="none" stroke="#00D5FF" strokeWidth="3" strokeLinecap="round" style={{ pathLength: progress, filter: 'drop-shadow(0 0 8px #00D5FF)' }} />
      {PTS.map(([x, y], i) => {
        const on = i === active, done = i < active
        const up = i % 2 === 0
        return (
          <g key={i}>
            {on && <circle cx={x} cy={y} r="22" fill="none" stroke="#00D5FF" className="ringpulse" />}
            <circle cx={x} cy={y} r="17" fill={on ? '#00D5FF' : '#0D1420'} stroke={done || on ? '#00D5FF' : '#91A0B5'} strokeOpacity={done || on ? 1 : 0.5} strokeWidth="2" style={{ transition: 'fill .4s' }} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill={on ? '#06090F' : done ? '#00D5FF' : '#91A0B5'}>{processStages[i].n}</text>
            <text x={x} y={up ? y - 34 : y + 46} textAnchor="middle" fontSize="14" fontWeight="600" fontFamily="Space Grotesk, sans-serif" fill={on ? '#F3F7FC' : '#91A0B5'} style={{ transition: 'fill .3s' }}>{processStages[i].short}</text>
          </g>
        )
      })}
    </svg>
  )
}

function Detail({ i }) {
  const s = processStages[i]
  return (
    <AnimatePresence mode="wait">
      <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="panel mx-auto grid max-w-4xl gap-6 rounded-3xl p-7 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-9">
        <p className="font-display text-7xl font-semibold leading-none tracking-tighter text-cyan/80">{s.n}</p>
        <div><h3 className="font-display text-2xl font-semibold tracking-tight text-white">{s.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">{s.desc}</p></div>
        <div className="rounded-xl border border-line bg-white/[.03] p-4 sm:max-w-[200px]"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-muted">Output</p><p className="mt-1 text-[13.5px] text-ink/90">{s.output}</p></div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function AuditTimeline() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const prog = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  // Reveal all six stages across the scroll range
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.max(0, Math.min(processStages.length - 1, Math.floor(v * processStages.length * 0.999)))))

  return (
    <section id="process" className="relative bg-surface">
      {/* Desktop: scroll-driven pathway pinned to the viewport */}
      <div ref={ref} className="hidden h-[340vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-20">
          <div className="techgrid absolute inset-0 -z-0 opacity-30 [mask-image:radial-gradient(ellipse_at_50%_50%,#000_10%,transparent_70%)]" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-[1300px] px-8">
            <SectionHead index="07" label="Audit process" title={<>A Structured Approach to <span className="text-cyan-grad">Enterprise Security.</span></>} className="mb-8" />
            <Pathway active={active} progress={prog} />
            <div className="mt-6"><Detail i={active} /></div>
            <p className="mt-6 text-center font-mono text-[10.5px] uppercase tracking-[.24em] text-muted">Scroll to advance · stage {active + 1} of {processStages.length}</p>
          </div>
        </div>
      </div>

      {/* Mobile and tablet: a simple vertical pathway */}
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8 lg:hidden">
        <SectionHead index="07" label="Audit process" title={<>A Structured Approach to <span className="text-cyan-grad">Enterprise Security.</span></>} />
        <ol className="relative mt-12 space-y-8 border-l border-cyan/30 pl-8">
          {processStages.map((s, i) => (
            <Reveal as="li" key={s.n} delay={0.04} className="relative">
              <span className="absolute -left-[46px] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-cyan bg-obsidian font-mono text-[11px] text-cyan">{s.n}</span>
              <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{s.desc}</p>
              <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[.16em] text-cyan/80">Output: {s.output}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
