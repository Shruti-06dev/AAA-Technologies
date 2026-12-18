import { useRef, useState } from 'react'
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Glyph from './Glyphs'
import Thread, { curve } from './Thread'
import { scrollToId } from './ui'
import { LAYERS } from '../data/infrastructure'

// Hero scene geometry (SVG viewBox 900 x 760)
const HN = {
  cloud: { x: 440, y: 120, glyph: 'cloud', label: 'CLOUD', lx: 150, ly: 70 },
  dc: { x: 250, y: 310, glyph: 'rack', label: 'SERVERS', lx: 30, ly: 250 },
  network: { x: 490, y: 340, glyph: 'network', label: 'NETWORK', lx: 560, ly: 400 },
  db: { x: 730, y: 270, glyph: 'db', label: 'DATABASE', lx: 740, ly: 190 },
  apps: { x: 170, y: 560, glyph: 'app', label: 'APPLICATIONS', lx: 20, ly: 640 },
  device: { x: 470, y: 620, glyph: 'device', label: 'DEVICES', lx: 400, ly: 700 },
  sec: { x: 740, y: 530, glyph: 'shield', label: 'SECURITY', lx: 700, ly: 620 },
}
const HE = [
  ['cloud', 'network', 'control'], ['cloud', 'dc', 'data'], ['cloud', 'db', 'data'], ['network', 'dc', 'data'],
  ['network', 'db', 'data'], ['network', 'sec', 'control'], ['network', 'device', 'data'], ['dc', 'apps', 'data'],
  ['apps', 'device', 'data'], ['device', 'sec', 'identity'], ['db', 'sec', 'identity'], ['cloud', 'sec', 'control'],
]

function HeroFloor() {
  return (
    <>
      {/* isometric floor plane */}
      <g transform="translate(450 470) scale(1 .5) rotate(45)" opacity=".5">
        {Array.from({ length: 17 }).map((_, i) => (
          <g key={i} stroke="#3978FF" strokeOpacity={i % 4 === 0 ? 0.28 : 0.1} strokeWidth="1">
            <line x1={-480 + i * 60} y1="-480" x2={-480 + i * 60} y2="480" />
            <line x1="-480" y1={-480 + i * 60} x2="480" y2={-480 + i * 60} />
          </g>
        ))}
      </g>
    </>
  )
}

function HeroScene({ near, motionOk }) {
  const connected = (a, b) => near && (a === near || b === near)
  return (
    <>
      {/* threads */}
      <g>
        {HE.map(([a, b, layer], i) => {
          const A = HN[a], B = HN[b]
          return (
            <Thread
              key={a + b} id={`h-${a}-${b}`} d={curve([A.x, A.y + 10], [B.x, B.y + 10], i % 2 ? 0.16 : -0.16)}
              color={LAYERS[layer].color} active={connected(a, b)} dim={!!near && !connected(a, b)}
              particles={2} dur={4.6 + (i % 4) * 0.7} reverse={i % 3 === 0} animate={motionOk}
            />
          )
        })}
      </g>
      {/* nodes */}
      {Object.entries(HN).map(([id, n]) => (
        <g key={id} transform={`translate(${n.x} ${n.y})`}>
          <ellipse cx="0" cy="42" rx="58" ry="16" fill="#00D5FF" opacity={near === id ? 0.16 : 0.06} style={{ transition: 'opacity .3s' }} />
          <Glyph type={n.glyph} active={near === id} color={id === 'sec' ? '#35E0A1' : '#00D5FF'} />
        </g>
      ))}
    </>
  )
}

function Labels({ near }) {
  return (
    <g className="hidden sm:block">
      {Object.entries(HN).map(([id, n], i) => (
        <g key={id} className="floaty" style={{ animationDelay: `${i * 0.6}s` }}>
          <line x1={n.lx + 40} y1={n.ly + 12} x2={n.x} y2={n.y} stroke="#00D5FF" strokeOpacity={near === id ? 0.8 : 0.3} strokeDasharray="2 4" />
          <rect x={n.lx} y={n.ly} width={id === 'apps' ? 132 : 104} height="26" rx="6" fill="#0D1420" fillOpacity=".92" stroke="#00D5FF" strokeOpacity={near === id ? 0.9 : 0.35} />
          <circle cx={n.lx + 12} cy={n.ly + 13} r="3" fill={id === 'sec' ? '#35E0A1' : '#00D5FF'} className="blink" />
          <text x={n.lx + 24} y={n.ly + 17} fill="#F3F7FC" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">{n.label}</text>
        </g>
      ))}
    </g>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const svgRef = useRef(null)
  const [near, setNear] = useState(null)
    const sceneX = useSpring(0, { stiffness: 60, damping: 18 })
  const sceneY = useSpring(0, { stiffness: 60, damping: 18 })
  const floorX = useSpring(0, { stiffness: 40, damping: 20 })
  const floorY = useSpring(0, { stiffness: 40, damping: 20 })
  const labelX = useTransform(sceneX, (v) => v * 1.6)
  const labelY = useTransform(sceneY, (v) => v * 1.6)

  const onMove = (e) => {
    if (reduce || !svgRef.current) return
    const r = svgRef.current.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width, ny = (e.clientY - r.top) / r.height
    sceneX.set((nx - 0.5) * -22); sceneY.set((ny - 0.5) * -16)
    floorX.set((nx - 0.5) * -8); floorY.set((ny - 0.5) * -6)
    const px = nx * 900, py = ny * 760
    let best = null, bd = 150 * 150
    for (const [id, n] of Object.entries(HN)) { const d = (n.x - px) ** 2 + (n.y - py) ** 2; if (d < bd) { bd = d; best = id } }
    setNear(best)
  }
  const onLeave = () => { sceneX.set(0); sceneY.set(0); floorX.set(0); floorY.set(0); setNear(null) }

  const line = (d, children) => (
    <motion.span initial={{ opacity: 0, y: '60%' }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] }} className="block">{children}</motion.span>
  )

  return (
    <section id="home" className="relative isolate overflow-hidden bg-obsidian" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="techgrid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_72%)]" aria-hidden="true" />
      <div className="absolute -right-40 top-[-10%] -z-10 h-[620px] w-[620px] rounded-full bg-azure/25 blur-[150px]" aria-hidden="true" />
      <div className="absolute -left-40 bottom-[-20%] -z-10 h-[460px] w-[460px] rounded-full bg-violet/15 blur-[140px]" aria-hidden="true" />

      <div className="mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-4 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-0 lg:pt-24">
        <div className="relative z-10">
          <motion.p initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="mb-7 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.26em] text-cyan">
            <span className="h-px w-10 bg-cyan" aria-hidden="true" /> AAA Technologies <span className="text-muted">|</span> Digital Trust &amp; Security
          </motion.p>
          <h1 className="font-display text-[clamp(34px,4.1vw,60px)] font-semibold leading-[0.98] tracking-[-0.04em] text-metal">
            <span className="block overflow-hidden pb-1">{line(0.1, 'Every Connection')}</span>
            <span className="block overflow-hidden pb-1">{line(0.2, 'Matters.')}</span>
            <span className="block overflow-hidden pb-1">{line(0.32, 'Every Layer')}</span>
            <span className="block overflow-hidden pb-2">{line(0.42, <>Must Be <span className="text-cyan-grad">Secure.</span></>)}</span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-7 max-w-xl text-[16px] leading-relaxed text-muted sm:text-[17px]">
            Strengthening enterprise digital ecosystems through independent cybersecurity audits, IT assurance, infrastructure assessment, and compliance expertise.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollToId('infrastructure')} className="group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan px-6 py-3.5 text-[15px] font-semibold text-obsidian transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-10px_rgba(0,213,255,.8)]">Explore Our Capabilities <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></button>
            <button onClick={() => scrollToId('contact')} className="inline-flex items-center justify-center rounded-xl border border-white/25 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-white/5">Request an Audit</button>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t hair pt-6 font-mono text-[11px] uppercase tracking-[.16em] text-muted">
            {['CERT-In empanelled since 2005', 'ISO 27001:2022', 'NSE · BSE listed'].map((t) => <li key={t} className="flex items-center gap-2"><i className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />{t}</li>)}
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="relative -mx-5 sm:mx-0 lg:-mr-24">
          <svg ref={svgRef} viewBox="0 0 900 760" className="h-auto w-full" role="img" aria-label="Illustrative enterprise infrastructure: servers, cloud, network, database, applications, devices and security nodes connected by animated data threads">
            <motion.g style={{ x: floorX, y: floorY }}>
              <HeroFloor />
            </motion.g>
            <motion.g style={{ x: sceneX, y: sceneY }}>
              <HeroScene near={near} motionOk={!reduce} />
            </motion.g>
            <motion.g style={{ x: labelX, y: labelY }}>
              <Labels near={near} />
            </motion.g>
          </svg>
          <p className="pointer-events-none absolute bottom-2 right-5 lg:right-28 font-mono text-[10px] uppercase tracking-[.2em] text-muted/70 sm:right-8">Illustrative architecture</p>
        </motion.div>
      </div>

      <button onClick={() => scrollToId('infrastructure')} aria-label="Scroll to infrastructure" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[.24em] text-muted transition hover:text-cyan lg:flex">Scroll <ChevronDown size={16} className="animate-bounce" aria-hidden="true" /></button>
    </section>
  )
}
