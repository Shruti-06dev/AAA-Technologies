import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { AlertTriangle, ShieldCheck } from 'lucide-react'
import Glyph from './Glyphs'
import Thread, { curve } from './Thread'
import { DemoNote, SectionHead } from './ui'
import { EDGES, LAYERS, NODES } from '../data/infrastructure'

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]))

export default function InfrastructureThreads() {
  const reduce = useReducedMotion()
  const wrap = useRef(null)
  const inView = useInView(wrap, { margin: '-20% 0px -20% 0px' })
  const [active, setActive] = useState('secops')
  const [touched, setTouched] = useState(false)

  // Gentle auto-tour while visible, until the visitor interacts
  useEffect(() => {
    if (reduce || touched || !inView) return
    const ids = NODES.map((n) => n.id)
    const t = setInterval(() => setActive((a) => ids[(ids.indexOf(a) + 1) % ids.length]), 4200)
    return () => clearInterval(t)
  }, [reduce, touched, inView])

  const pick = (id) => { setTouched(true); setActive(id) }

  const edges = useMemo(() => EDGES.map(([a, b, layer], i) => {
    const A = byId[a], B = byId[b]
    const spoke = a === 'secops' || b === 'secops'
    return { a, b, layer, key: `${a}-${b}`, d: curve([A.x, A.y], [B.x, B.y], spoke ? 0.08 : i % 2 ? 0.2 : -0.2), speed: 5 + (i % 5) * 0.8, rev: i % 3 === 1 }
  }), [])

  const node = byId[active]
  const linked = new Set([active])
  edges.forEach((e) => { if (e.a === active) linked.add(e.b); if (e.b === active) linked.add(e.a) })

  return (
    <section id="infrastructure" className="relative isolate overflow-hidden bg-gradient-to-b from-obsidian via-surface to-obsidian py-24 lg:py-32">
      <div className="techgrid-fine absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_50%_50%,#000_20%,transparent_75%)]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead index="01" label="Connected ecosystem" title={<>One Connected Infrastructure. <span className="text-cyan-grad">Multiple Layers of Protection.</span></>} sub="Every system depends on others. Select a component to see how it connects, where the risk sits and what an audit examines." />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10.5px] uppercase tracking-[.16em] text-muted" aria-label="Thread legend">
            {Object.values(LAYERS).map((l) => <li key={l.label} className="flex items-center gap-2"><i className="h-[2px] w-6 rounded" style={{ background: l.color, boxShadow: `0 0 8px ${l.color}` }} aria-hidden="true" />{l.label}</li>)}
          </ul>
        </div>

        <div ref={wrap} className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          <div className="panel relative overflow-hidden rounded-3xl p-2 sm:p-4" onPointerLeave={() => {}}>
            <div className="techgrid-fine absolute inset-0 opacity-50" aria-hidden="true" />
            <svg viewBox="0 0 1100 650" className="relative h-auto w-full" role="group" aria-label="Interactive enterprise architecture with animated data threads">
              <g>
                {edges.map((e) => {
                  const on = e.a === active || e.b === active
                  return <Thread key={e.key} id={`t-${e.key}`} d={e.d} color={LAYERS[e.layer].color} active={on} dim={!on} particles={2} dur={e.speed} reverse={e.rev} animate={!reduce} />
                })}
              </g>
              {NODES.map((n) => {
                const on = n.id === active, rel = linked.has(n.id)
                return (
                  <g key={n.id} transform={`translate(${n.x} ${n.y})`} style={{ opacity: rel ? 1 : 0.45, transition: 'opacity .35s', cursor: 'pointer' }}
                    role="button" tabIndex={0} aria-pressed={on} aria-label={`${n.label}: show security and audit details`}
                    onPointerEnter={() => pick(n.id)} onFocus={() => pick(n.id)} onClick={() => pick(n.id)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(n.id) } }}>
                    <circle r="74" fill="transparent" />
                    {on && <circle r="52" fill="none" stroke="#00D5FF" strokeOpacity=".7" className="ringpulse" />}
                    <ellipse cx="0" cy="40" rx="62" ry="17" fill="#00D5FF" opacity={on ? 0.18 : 0.06} />
                    <g transform={`scale(${n.id === 'secops' ? 1.25 : 1})`}><Glyph type={n.glyph} active={on} color={n.id === 'secops' ? '#35E0A1' : '#00D5FF'} /></g>
                    <g className="hidden md:block">
                      <rect x="-70" y={n.id === 'secops' ? 62 : 52} width="140" height="24" rx="6" fill="#0D1420" fillOpacity=".92" stroke="#00D5FF" strokeOpacity={on ? 0.9 : 0.25} />
                      <text y={n.id === 'secops' ? 78 : 68} textAnchor="middle" fill="#F3F7FC" fontSize="12" fontFamily="JetBrains Mono, monospace" letterSpacing="1">{n.label.toUpperCase()}</text>
                    </g>
                  </g>
                )
              })}
            </svg>
            <div className="relative mt-1 flex gap-2 overflow-x-auto px-2 pb-2 scrollbar-none md:hidden" role="tablist" aria-label="Infrastructure components">
              {NODES.map((n) => (
                <button key={n.id} role="tab" aria-selected={active === n.id} onClick={() => pick(n.id)} className={`shrink-0 rounded-full border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider ${active === n.id ? 'border-cyan bg-cyan/15 text-cyan' : 'border-line text-muted'}`}>{n.label}</button>
              ))}
            </div>
          </div>

          <aside className="panel relative flex min-h-[420px] flex-col rounded-3xl p-6 sm:p-7" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="flex flex-1 flex-col">
                <p className="font-mono text-[10.5px] uppercase tracking-[.24em] text-cyan">Selected component</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">{node.label}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{node.overview}</p>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <p className="mb-2 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[.2em] text-risk"><AlertTriangle size={13} aria-hidden="true" /> Typical risks</p>
                    <ul className="space-y-1.5 text-[13.5px] text-ink/90">{node.risks.map((r) => <li key={r} className="flex gap-2"><i className="mt-2 h-1 w-1 shrink-0 rounded-full bg-risk" aria-hidden="true" />{r}</li>)}</ul>
                  </div>
                  <div>
                    <p className="mb-2 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[.2em] text-ok"><ShieldCheck size={13} aria-hidden="true" /> Audit scope</p>
                    <ul className="space-y-1.5 text-[13.5px] text-ink/90">{node.audit.map((r) => <li key={r} className="flex gap-2"><i className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ok" aria-hidden="true" />{r}</li>)}</ul>
                  </div>
                </div>
                <div className="mt-auto pt-6">
                  <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[.2em] text-muted">Connected to</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {[...linked].filter((i) => i !== active).map((i) => <li key={i}><button onClick={() => pick(i)} className="rounded-full border border-line px-2.5 py-1 text-[11.5px] text-muted transition hover:border-cyan/60 hover:text-white">{byId[i].label}</button></li>)}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
        <div className="mt-6"><DemoNote>Illustrative architecture. Not a live view of any customer environment.</DemoNote></div>
      </div>
    </section>
  )
}
