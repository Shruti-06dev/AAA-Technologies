import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Crosshair, ScanSearch } from 'lucide-react'
import Glyph from './Glyphs'
import Thread, { curve } from './Thread'
import { DemoNote, SectionHead } from './ui'
import { THREATS } from '../data/infrastructure'

const SEV = {
  Critical: { c: '#FF5C7A', d: 'Immediate exposure of critical assets or data.' },
  High: { c: '#FF9A47', d: 'Serious weakness likely to be exploited if left open.' },
  Medium: { c: '#FFB547', d: 'Meaningful weakness that needs planned remediation.' },
  Low: { c: '#00D5FF', d: 'Minor issue or hardening opportunity.' },
}
// Illustrative classification only
const CLASS = { net: 'High', app: 'Critical', acc: 'High', data: 'Critical', cfg: 'Medium', iam: 'Medium', dbs: 'High', cmp: 'Medium' }

const CX = 450, CY = 380, R_OUT = 310, R_BOUND = 188
const polar = (r, a) => [CX + r * Math.cos(a), CY + r * Math.sin(a)]

export default function ThreatIntelligence() {
  const reduce = useReducedMotion()
  const [id, setId] = useState('app')
  const t = THREATS.find((x) => x.id === id)
  const sev = SEV[CLASS[id]]

  return (
    <section id="cybersecurity" className="relative isolate overflow-hidden bg-surface py-24 lg:py-32">
      <div className="techgrid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_30%_50%,#000_10%,transparent_70%)]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead index="03" label="Threat landscape" title={<>See Beyond the Surface. <span className="text-cyan-grad">Understand Every Risk.</span></>} sub="Eight categories of risk surround every digital estate. An audit maps each one to the controls that should contain it." />

        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
          <div className="relative">
            <svg viewBox="-110 0 1120 760" className="h-auto w-full" role="group" aria-label="Illustrative radar of eight threat categories around a protected infrastructure core">
              <defs>
                <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#00D5FF" stopOpacity="0" />
                  <stop offset="1" stopColor="#00D5FF" stopOpacity=".28" />
                </linearGradient>
                <radialGradient id="coreGlow"><stop offset="0" stopColor="#3978FF" stopOpacity=".35" /><stop offset="1" stopColor="#3978FF" stopOpacity="0" /></radialGradient>
              </defs>
              {/* rings */}
              {[R_OUT + 24, R_OUT - 70, 110].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="#91A0B5" strokeOpacity={0.12 + i * 0.03} />)}
              {Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2, [x1, y1] = polar(R_OUT + 24, a), [x2, y2] = polar(R_OUT + (i % 3 ? 32 : 40), a); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#91A0B5" strokeOpacity=".25" /> })}
              <circle cx={CX} cy={CY} r="150" fill="url(#coreGlow)" />
              {/* radar sweep */}
              {!reduce && <g className="sweep" style={{ transformOrigin: `${CX}px ${CY}px`, transformBox: 'view-box' }}><path d={`M${CX} ${CY} L${CX + R_OUT + 24} ${CY} A${R_OUT + 24} ${R_OUT + 24} 0 0 0 ${polar(R_OUT + 24, -0.7)[0]} ${polar(R_OUT + 24, -0.7)[1]} Z`} fill="url(#sweepGrad)" /></g>}
              {/* security boundary */}
              <circle cx={CX} cy={CY} r={R_BOUND} fill="none" stroke="#00D5FF" strokeOpacity=".55" strokeWidth="1.4" strokeDasharray="6 8" className="spin-slow" style={{ transformOrigin: `${CX}px ${CY}px`, transformBox: 'view-box' }} />
              <text x={CX} y={CY - R_BOUND - 10} textAnchor="middle" fill="#00D5FF" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="3">SECURITY BOUNDARY</text>
              {/* threat paths */}
              {THREATS.map((th, i) => {
                const a = -Math.PI / 2 + (i * Math.PI) / 4
                const from = polar(R_OUT, a), to = polar(86, a)
                const on = th.id === id
                return <Thread key={th.id} id={`thr-${th.id}`} d={curve(from, to, i % 2 ? 0.1 : -0.1)} color={SEV[CLASS[th.id]].c} active={on} dim={!on} particles={1} dur={4 + (i % 3)} animate={!reduce} width={1.3} />
              })}
              {/* boundary crossings */}
              {THREATS.map((th, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 4, [x, y] = polar(R_BOUND, a); const on = th.id === id; return <rect key={th.id} x={x - 4.5} y={y - 4.5} width="9" height="9" transform={`rotate(45 ${x} ${y})`} fill="#06090F" stroke={SEV[CLASS[th.id]].c} strokeWidth="1.5" opacity={on ? 1 : 0.4} /> })}
              {/* core */}
              <g transform={`translate(${CX} ${CY})`}>
                <polygon points="0,-82 71,-41 71,41 0,82 -71,41 -71,-41" fill="#0D1420" stroke="#3978FF" strokeOpacity=".8" strokeWidth="1.4" />
                <polygon points="0,-64 55,-32 55,32 0,64 -55,32 -55,-32" fill="none" stroke="#00D5FF" strokeOpacity=".35" />
                <g transform="translate(0 -4) scale(.78)"><Glyph type="rack" color="#00D5FF" active /></g>
                <text y="62" textAnchor="middle" fill="#F3F7FC" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2">PROTECTED ESTATE</text>
              </g>
              {/* hotspots */}
              {THREATS.map((th, i) => {
                const a = -Math.PI / 2 + (i * Math.PI) / 4
                const [x, y] = polar(R_OUT, a)
                const on = th.id === id
                const c = SEV[CLASS[th.id]].c
                const right = Math.cos(a) > 0.3, left = Math.cos(a) < -0.3
                const anchor = right ? 'start' : left ? 'end' : 'middle'
                const tx = right ? 24 : left ? -24 : 0
                const ty = Math.sin(a) > 0.5 ? 36 : Math.sin(a) < -0.5 ? -26 : 4
                return (
                  <g key={th.id} role="button" tabIndex={0} aria-pressed={on} aria-label={`${th.label}: show details`} style={{ cursor: 'pointer' }}
                    onPointerEnter={() => setId(th.id)} onFocus={() => setId(th.id)} onClick={() => setId(th.id)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setId(th.id) } }}>
                    <circle cx={x} cy={y} r="34" fill="transparent" />
                    {on && <circle cx={x} cy={y} r="14" fill="none" stroke={c} className="ringpulse" />}
                    <circle cx={x} cy={y} r={on ? 11 : 8} fill="#06090F" stroke={c} strokeWidth="2" style={{ transition: 'r .25s' }} />
                    <circle cx={x} cy={y} r="3" fill={c} />
                    <g className="hidden md:block">
                      <text x={x + tx} y={y + ty} textAnchor={anchor} fill={on ? '#F3F7FC' : '#91A0B5'} fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">{th.label}</text>
                    </g>
                  </g>
                )
              })}
            </svg>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1 scrollbar-none md:hidden" role="tablist" aria-label="Threat categories">
              {THREATS.map((th) => <button key={th.id} role="tab" aria-selected={th.id === id} onClick={() => setId(th.id)} className={`shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] ${th.id === id ? 'border-cyan bg-cyan/15 text-cyan' : 'border-line text-muted'}`}>{th.label}</button>)}
            </div>
          </div>

          <div className="space-y-5">
            <div className="panel rounded-3xl p-6 sm:p-7" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={t.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.26 }}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[10.5px] uppercase tracking-[.24em] text-cyan">Threat category</p>
                    <span className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[.14em]" style={{ color: sev.c, borderColor: `${sev.c}55`, background: `${sev.c}14` }}>{CLASS[t.id]} · illustrative</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">{t.label}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{t.brief}</p>
                  <div className="mt-5 rounded-xl border border-line bg-white/[.03] p-4">
                    <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[.2em] text-muted"><ScanSearch size={13} aria-hidden="true" /> Audit domain</p>
                    <p className="mt-1 font-display text-lg font-medium text-white">{t.domain}</p>
                    <ul className="mt-3 space-y-1.5 text-[13.5px] text-ink/90">{t.checks.map((c) => <li key={c} className="flex gap-2"><Crosshair size={13} className="mt-1 shrink-0 text-ok" aria-hidden="true" />{c}</li>)}</ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="panel rounded-2xl p-5">
              <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[.22em] text-muted">Risk classification</p>
              <ul className="space-y-2.5">
                {Object.entries(SEV).map(([k, v]) => (
                  <li key={k} className="flex items-start gap-3 text-[13px]"><i className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: v.c, boxShadow: `0 0 8px ${v.c}` }} aria-hidden="true" /><span><b className="font-semibold text-white">{k}</b> <span className="text-muted">{v.d}</span></span></li>
                ))}
              </ul>
            </div>
            <DemoNote>Illustrative visualisation. Not real-time threat detection.</DemoNote>
          </div>
        </div>
      </div>
    </section>
  )
}
