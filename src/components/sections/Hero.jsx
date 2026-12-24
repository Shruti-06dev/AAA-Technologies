import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import Globe from '../common/Globe'
import { scrollToId } from '../common/ui'
import { hero } from '../../data/content'
import { sentinelHero } from '../../data/siteContent'
import { useLiveFeed } from '../../hooks/useLiveFeed'

const sevCls = {
  critical: 'text-rose-700 bg-rose-500/15',
  high: 'text-amber-700 bg-orange-500/15',
  medium: 'text-yellow-800 bg-amber-500/20',
  low: 'text-sky-700 bg-sky-500/15',
}

function Spark({ data }) {
  const max = Math.max(...data, 1), w = 240, h = 40
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * (h - 6) - 3}`)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-10 w-full" preserveAspectRatio="none" aria-hidden="true">
      <polygon points={`0,${h} ${pts.join(' ')} ${w},${h}`} fill="rgba(90,72,232,.18)" />
      <polyline points={pts.join(' ')} fill="none" stroke="#5a48e8" strokeWidth="1.6" />
    </svg>
  )
}

export default function SentinelHero() {
  const { events, total, blocked, flagged, series, onAttack } = useLiveFeed(5)
  const [clock, setClock] = useState(() => new Date().toLocaleTimeString('en-GB'))
  const [tilt, setTilt] = useState({ rx: 4, ry: -8, nx: 0, ny: 0 })

  useEffect(() => {
    const id = setInterval(() => {
      if (!document.hidden) setClock(new Date().toLocaleTimeString('en-GB'))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || window.innerWidth <= 900) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setTilt({ rx: 4 + ny * -14, ry: -8 + nx * -18, nx, ny })
  }

  const resetTilt = () => setTilt({ rx: 4, ry: -8, nx: 0, ny: 0 })

  const chips = [
    { cls: '-right-4 -top-6', depth: 26, bg: 'bg-rose-500/15 text-rose-600', icon: AlertTriangle, label: 'Blocked · sample', value: '1,284' },
    { cls: '-bottom-10 -left-4', depth: -38, bg: 'bg-emerald-500/15 text-leaf', icon: ShieldCheck, label: 'Credential', value: 'CERT-In empanelled' },
    { cls: '-bottom-10 right-5', depth: 52, bg: 'bg-brand/15 text-brand', icon: CheckCircle2, label: 'Risk · sample', value: '72 → 38' },
  ]

  return (
    <section id="home" onPointerMove={onMove} onPointerLeave={resetTilt} className="relative overflow-hidden bg-white pb-12 pt-8 md:pt-10 lg:pb-16 lg:pt-12">
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-none items-start gap-10 px-[clamp(1.125rem,4.5vw,5.5rem)] lg:grid-cols-[1fr_1.12fr] lg:gap-12">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[#f3f1fc] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-brand">
            <i className="pulse-dot h-2 w-2 rounded-full bg-leaf" /> {hero.pill}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="mt-5 text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl xl:text-[52px]">
            Global cyber security <span className="bg-gradient-to-r from-[#5a48e8] via-[#2f7bf0] to-[#0f9f6e] bg-clip-text text-transparent">audit &amp; consulting</span> firm
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
            {hero.lead} <span className="font-semibold text-ink">{sentinelHero.tagline}</span>
          </motion.p>

          <div className="mt-6 grid max-w-[520px] gap-2.5 sm:grid-cols-2">
            <button onClick={() => scrollToId('contact')} className="btn-primary inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-bold text-white">
              {sentinelHero.primaryCta} <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollToId('services')} className="btn-ghost rounded-lg bg-white px-4 py-3 text-sm font-bold">
              {sentinelHero.secondaryCta}
            </button>
            <button onClick={() => scrollToId('infra')} className="justify-self-start py-1 text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink sm:col-span-2">
              Explore the infrastructure view
            </button>
          </div>

          <div className="mt-7 grid max-w-[520px] grid-cols-3 gap-2.5">
            {[['2005', 'CERT-In empanelled'], ['NSE · BSE', 'Main boards'], ['CMMI 5', 'Process maturity']].map(([b, s]) => (
              <div key={b} className="glass rounded-2xl p-3.5">
                <b className="block text-lg font-bold tracking-tight text-ink sm:text-xl">{b}</b>
                <span className="text-xs text-slate-500">{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative" style={{ perspective: '1100px' }}>
          {chips.map((c) => {
            const IconComp = c.icon
            return (
              <div key={c.label} style={{ transform: `translate3d(${tilt.nx * c.depth}px, ${tilt.ny * c.depth * 0.7}px, 0)` }}
                className={`glass pointer-events-none absolute z-10 hidden items-center gap-2.5 rounded-xl px-3.5 py-2.5 transition-transform duration-300 lg:flex ${c.cls}`}>
                <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${c.bg}`}><IconComp size={15} /></span>
                <span><small className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">{c.label}</small><b className="text-xs font-bold text-ink">{c.value}</b></span>
              </div>
            )
          })}

          <div style={{ transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg)` }}
            className="glass overflow-hidden rounded-2xl transition-transform duration-300 ease-out" aria-label="Simulated security operations console">
            <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-[#f8f7fd] px-4 py-2.5">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.14em] text-brand"><Activity size={13} /> Security operations console</span>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-leaf"><i className="pulse-dot h-1.5 w-1.5 rounded-full bg-leaf" /> Simulation</span>
            </div>

            <div className="grid md:grid-cols-2">
              <div className="relative aspect-square max-h-[320px] min-h-[250px] w-full bg-[#0b0828]">
                <Globe className="absolute inset-0 h-full w-full" onAttack={onAttack} />
                <div className="absolute bottom-2 left-3.5 flex gap-3.5 font-mono text-[11px] uppercase tracking-wider text-indigo-100/80">
                  <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-rose-400" />Attempt</span>
                  <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Protected hub</span>
                </div>
              </div>
              <div className="flex flex-col border-t border-[var(--color-line)] md:border-l md:border-t-0">
                <p className="px-4 pt-3 font-mono text-[11px] uppercase tracking-[.2em] text-slate-500">Sample event stream</p>
                <ul className="flex h-[284px] flex-col gap-1.5 overflow-hidden px-3 py-2" aria-live="off">
                  {events.map((e) => (
                    <li key={e.id} className="grid h-[50px] shrink-0 grid-cols-[1fr_auto] grid-rows-2 gap-x-2 overflow-hidden rounded-lg border border-[var(--color-line)] bg-[#faf9ff] px-2.5 py-1.5">
                      <span className="truncate font-mono text-[11px] text-slate-500">{e.time} · {e.origin}</span>
                      <span className={`rounded px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${sevCls[e.sev]}`}>{e.sev}</span>
                      <span title={`${e.msg} → ${e.action}`} className="col-span-2 truncate text-xs font-medium text-ink">{e.msg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-[repeat(3,auto)_1fr] items-center gap-5 border-t border-[var(--color-line)] px-4 py-2.5">
              {[['Events analysed', total], ['Blocked', blocked], ['Flagged', flagged]].map(([k, v]) => (
                <div key={k}><b className="block min-w-[3ch] font-mono text-lg tabular-nums text-ink">{v}</b><span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{k}</span></div>
              ))}
              <Spark data={series} />
            </div>
            <p className="border-t border-[var(--color-line)] bg-[#faf9ff] px-4 py-1.5 text-center font-mono text-[11px] text-slate-500">
              Illustrative simulated events. Not real customer data. · {clock} IST (local)
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
