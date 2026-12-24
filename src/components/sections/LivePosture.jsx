import { useEffect, useRef, useState } from 'react'
import { threats, regulatoryCoverage } from '../../data/content'
import { SectionHeading, Reveal } from '../common/ui'

const INIT_COUNTS = { t1: 14, t2: 11, t3: 6, t4: 9, t5: 12, t6: 8, t7: 10, t8: 5 }
const ARC = 263.9
const rnd = (a, b) => a + Math.random() * (b - a)
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

export default function LivePosture() {
  const [risk, setRisk] = useState(72)
  const [counts, setCounts] = useState(INIT_COUNTS)
  const [comp, setComp] = useState(() => regulatoryCoverage.map((r) => r.pct))
  const [series, setSeries] = useState(() => Array.from({ length: 40 }, () => 3 + Math.floor(Math.random() * 7)))
  const chartRef = useRef(null)

  useEffect(() => {
    const drawChart = () => {
      const canvas = chartRef.current
      if (!canvas) return
      const r = canvas.getBoundingClientRect()
      if (!r.width) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = r.width * dpr
      canvas.height = r.height * dpr
      const c = canvas.getContext('2d')
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.clearRect(0, 0, r.width, r.height)

      const w = r.width, h = r.height, max = Math.max(...series, 1) * 1.15
      c.strokeStyle = 'rgba(30,22,100,.08)'
      c.lineWidth = 1
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (h * i) / 4); c.lineTo(w, (h * i) / 4); c.stroke() }

      const pts = series.map((v, i) => [(i / (series.length - 1)) * w, h - 4 - (v / max) * (h - 8)])
      c.beginPath()
      pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)))
      c.lineTo(w, h); c.lineTo(0, h); c.closePath()
      c.fillStyle = 'rgba(90,72,232,.18)'
      c.fill()

      c.beginPath()
      pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)))
      c.strokeStyle = '#5a48e8'
      c.lineWidth = 1.6
      c.stroke()
    }
    drawChart()
    window.addEventListener('resize', drawChart)
    return () => window.removeEventListener('resize', drawChart)
  }, [series])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t1 = setInterval(() => {
      if (document.hidden) return
      setRisk((v) => clamp(v + rnd(-2.5, 2.5), 60, 82))
      setComp((prev) => prev.map((v) => clamp(v + Math.round(rnd(-1, 1)), 60, 97)))
    }, 3500)
    const t2 = setInterval(() => {
      if (document.hidden) return
      const key = `t${1 + Math.floor(Math.random() * 8)}`
      setCounts((prev) => ({ ...prev, [key]: prev[key] + 1 }))
      setSeries((prev) => [...prev.slice(1), 3 + Math.floor(Math.random() * 7)])
    }, 2800)
    return () => { clearInterval(t1); clearInterval(t2) }
  }, [])

  const maxCount = Math.max(1, ...Object.values(counts))

  return (
    <section id="posture" className="bg-[#fbfaff] py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading align="center" eyebrow="Live posture" title={<>Understand risks before they become <span className="text-grad">threats.</span></>} sub="Eight threat vectors and regulatory coverage, shown with simulated values for illustration." />

        <Reveal className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr]">
          <div className="glass rounded-2xl p-6">
            <h3 className="text-[15px] font-bold text-ink">Risk index</h3>
            <p className="mb-4 text-xs text-slate-500">Composite score, lower is safer</p>
            <div className="relative mx-auto my-2 h-[150px] w-[150px]">
              <svg viewBox="0 0 100 100" className="-rotate-90" width="150" height="150">
                <defs><linearGradient id="lpGrad"><stop offset="0" stopColor="#5a48e8" /><stop offset="1" stopColor="#fb7185" /></linearGradient></defs>
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(30,22,100,.09)" strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="url(#lpGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={ARC} strokeDashoffset={ARC * (1 - risk / 100)} style={{ transition: 'stroke-dashoffset 1s ease' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <b className="text-4xl font-bold tracking-tight tabular-nums text-ink">{Math.round(risk)}</b>
                <span className="font-mono text-[11px] uppercase tracking-[.14em] text-slate-500">Risk index</span>
              </div>
            </div>
            <div className="mt-3"><canvas ref={chartRef} role="img" className="block h-[110px] w-full" aria-label="Simulated events per minute" /></div>
            <p className="mt-2 text-xs text-slate-500">Events per minute (simulated)</p>
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="text-[15px] font-bold text-ink">Threat vectors</h3>
            <p className="mb-4 text-xs text-slate-500">Updates as events arrive</p>
            <div className="space-y-3">
              {threats.map((t) => (
                <div key={t.id} className="text-xs text-slate-600">
                  <div className="mb-1 flex justify-between"><span>{t.label}</span><b className="font-mono tabular-nums text-ink">{counts[t.id]}</b></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-indigo-950/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-rose-400 transition-all duration-700" style={{ width: `${(counts[t.id] / maxCount) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-6 md:col-span-2 lg:col-span-1">
            <h3 className="text-[15px] font-bold text-ink">Regulatory coverage</h3>
            <p className="mb-4 text-xs text-slate-500">Sample assessment against frameworks</p>
            <div className="space-y-4">
              {regulatoryCoverage.map((r, i) => (
                <div key={r.label} className="text-xs text-slate-600">
                  <div className="mb-1 flex justify-between"><span>{r.label}</span><b className="font-mono tabular-nums text-ink">{comp[i]}%</b></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-indigo-950/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-700" style={{ width: `${comp[i]}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
