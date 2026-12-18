import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, Crosshair, ListChecks } from 'lucide-react'
import { DemoNote, Reveal, SectionHead } from './ui'
import { STACK } from '../data/infrastructure'

// Isometric slab geometry
const CX = 300, W = 440, H = 150, T = 16, STEP = 88, TOP = 110
const diamond = (y) => [[CX, y], [CX + W / 2, y + H / 2], [CX, y + H], [CX - W / 2, y + H / 2]]
const pts = (a) => a.map((p) => p.join(',')).join(' ')

// Point inside a slab's top face (u,v in 0..1 along the two iso axes)
const inside = (y, u, v) => {
  const x = CX + (u - v) * (W / 2), yy = y + (u + v) * (H / 2)
  return [x, yy]
}

function Slab({ layer, i, active, lifted, onPick }) {
  const y = TOP + i * STEP
  const color = active ? '#00D5FF' : '#3978FF'
  const top = diamond(y)
  const left = [[CX - W / 2, y + H / 2], [CX, y + H], [CX, y + H + T], [CX - W / 2, y + H / 2 + T]]
  const right = [[CX, y + H], [CX + W / 2, y + H / 2], [CX + W / 2, y + H / 2 + T], [CX, y + H + T]]
  const grid = [0.25, 0.5, 0.75].flatMap((k) => [
    [inside(y, k, 0), inside(y, k, 1)],
    [inside(y, 0, k), inside(y, 1, k)],
  ])
  const dots = [[0.3, 0.3], [0.7, 0.35], [0.45, 0.7], [0.75, 0.75], [0.2, 0.65]]
  return (
    <motion.g
      animate={{ y: lifted }} transition={{ type: 'spring', stiffness: 140, damping: 20 }}
      role="button" tabIndex={0} aria-pressed={active} aria-label={`${layer.label}, layer ${layer.tag}`}
      onClick={() => onPick(layer.id)} onPointerEnter={() => onPick(layer.id)} onFocus={() => onPick(layer.id)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(layer.id) } }}
      style={{ cursor: 'pointer', outline: 'none' }}
    >
      <polygon points={pts(left)} fill="#0a121f" stroke={color} strokeOpacity={active ? 0.9 : 0.4} strokeWidth="1" />
      <polygon points={pts(right)} fill="#0f1a2b" stroke={color} strokeOpacity={active ? 0.9 : 0.4} strokeWidth="1" />
      <polygon points={pts(top)} fill={active ? 'rgba(0,213,255,.13)' : 'rgba(17,28,43,.92)'} stroke={color} strokeOpacity={active ? 1 : 0.55} strokeWidth={active ? 1.6 : 1} style={{ filter: active ? 'drop-shadow(0 0 18px rgba(0,213,255,.45))' : 'none', transition: 'fill .3s' }} />
      {grid.map(([a, b], k) => <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeOpacity={active ? 0.3 : 0.12} />)}
      {dots.map(([u, v], k) => { const [x, yy] = inside(y, u, v); return <g key={k}><rect x={x - 6} y={yy - 3.5} width="12" height="7" rx="1.5" fill="#08111e" stroke={color} strokeOpacity={active ? 0.9 : 0.4} strokeWidth=".8" /><circle cx={x - 3} cy={yy} r="1.1" fill="#35E0A1" className="blink" style={{ animationDelay: `${(k + i) * 0.35}s` }} /></g> })}
      {/* leader + label */}
      <g>
        <line x1={CX + W / 2 + 4} y1={y + H / 2} x2={CX + W / 2 + 50} y2={y + H / 2} stroke="#00D5FF" strokeOpacity={active ? 0.9 : 0.35} strokeDasharray="2 3" />
        <circle cx={CX + W / 2} cy={y + H / 2} r="3" fill="#00D5FF" opacity={active ? 1 : 0.5} />
        <text x={CX + W / 2 + 58} y={y + H / 2 - 4} fill={active ? '#00D5FF' : '#91A0B5'} fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">{layer.tag}</text>
        <text x={CX + W / 2 + 58} y={y + H / 2 + 12} fill={active ? '#F3F7FC' : '#B7C3D4'} fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">{layer.label}</text>
      </g>
    </motion.g>
  )
}

export default function InfrastructureShowcase() {
  const [id, setId] = useState('network')
  const idx = STACK.findIndex((l) => l.id === id)
  const layer = STACK[idx]

  return (
    <section id="stack" className="relative isolate overflow-hidden bg-obsidian py-24 lg:py-32">
      <div className="absolute left-0 top-1/3 -z-10 h-[500px] w-[500px] rounded-full bg-azure/15 blur-[150px]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead index="02" label="The digital foundation" title={<>Securing the Infrastructure <span className="text-cyan-grad">Behind Modern Business.</span></>} sub="Seven layers, from connected devices to the physical data center. Each one has its own risks and its own audit scope. Select a layer to lift it out of the stack." />

        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal className="relative">
            <div className="techgrid-fine absolute inset-0 rounded-[2rem] opacity-40 [mask-image:radial-gradient(ellipse_at_40%_50%,#000_30%,transparent_80%)]" aria-hidden="true" />
            <svg viewBox="0 0 800 820" className="relative mx-auto h-auto w-full max-w-[720px]" role="group" aria-label="Isometric stack of seven infrastructure layers">
              {[...STACK].reverse().map((l) => {
                const i = STACK.indexOf(l)
                // layers above the active one rise to expose it; the active one floats slightly
                const lifted = i < idx ? -46 : i === idx ? -14 : 0
                return <Slab key={l.id} layer={l} i={i} active={i === idx} lifted={lifted} onPick={setId} />
              })}
            </svg>
          </Reveal>

          <div>
            <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-none" role="tablist" aria-label="Infrastructure layers">
              {STACK.map((l) => (
                <button key={l.id} role="tab" aria-selected={l.id === id} onClick={() => setId(l.id)} className={`shrink-0 rounded-lg border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition ${l.id === id ? 'border-cyan bg-cyan/12 text-cyan' : 'border-line text-muted hover:text-white'}`}>{l.tag}</button>
              ))}
            </div>
            <div className="panel rounded-3xl p-6 sm:p-8" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={layer.id} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.28 }}>
                  <p className="font-mono text-[11px] uppercase tracking-[.24em] text-cyan">Layer {layer.tag} · Infrastructure overview</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">{layer.label}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{layer.overview}</p>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="mb-2.5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[.2em] text-risk"><AlertTriangle size={13} aria-hidden="true" /> Associated risks</p>
                      <ul className="space-y-2 text-[14px] text-ink/90">{layer.risks.map((r) => <li key={r} className="flex gap-2.5"><i className="mt-2 h-1 w-1 shrink-0 rounded-full bg-risk" aria-hidden="true" />{r}</li>)}</ul>
                    </div>
                    <div>
                      <p className="mb-2.5 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[.2em] text-ok"><ListChecks size={13} aria-hidden="true" /> Audit activities</p>
                      <ul className="space-y-2 text-[14px] text-ink/90">{layer.activities.map((r) => <li key={r} className="flex gap-2.5"><i className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ok" aria-hidden="true" />{r}</li>)}</ul>
                    </div>
                  </div>
                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-white/[.03] p-4">
                    <Crosshair size={18} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
                    <div><p className="font-mono text-[10.5px] uppercase tracking-[.2em] text-muted">Assessment scope</p><p className="mt-1 text-[14px] text-ink/90">{layer.scope}</p></div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-4"><DemoNote>Conceptual model of a typical enterprise estate</DemoNote></div>
          </div>
        </div>
      </div>
    </section>
  )
}
