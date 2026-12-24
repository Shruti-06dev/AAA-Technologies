import { useEffect, useMemo, useRef, useState } from 'react'
import { SectionHeading, Reveal } from '../common/ui'

const NODES = [
  { id: 'internet', label: 'Internet', x: 70, y: 220, risk: 'med', layer: 'perimeter', checks: ['External attack surface mapping', 'DNS and certificate hygiene', 'Exposed service discovery'] },
  { id: 'waf', label: 'Firewall / WAF', x: 230, y: 220, risk: 'low', layer: 'perimeter', checks: ['Firewall rule-base review', 'WAF policy effectiveness', 'Unused and over-broad rules'] },
  { id: 'lb', label: 'Load balancer', x: 390, y: 220, risk: 'low', layer: 'perimeter', checks: ['TLS configuration and ciphers', 'Session handling', 'DDoS resilience posture'] },
  { id: 'app', label: 'Application tier', x: 560, y: 100, risk: 'high', layer: 'application', checks: ['Application security testing (VAPT)', 'Secure OS configuration', 'Patch and vulnerability status'] },
  { id: 'iam', label: 'Identity & access', x: 560, y: 220, risk: 'med', layer: 'application', checks: ['Privileged access review', 'MFA coverage', 'Dormant account detection'] },
  { id: 'end', label: 'Endpoints', x: 560, y: 340, risk: 'med', layer: 'application', checks: ['Endpoint hardening', 'EDR coverage', 'Removable media controls'] },
  { id: 'db', label: 'Database tier', x: 740, y: 100, risk: 'low', layer: 'data', checks: ['Database hardening', 'Encryption at rest', 'Access and activity audit'] },
  { id: 'cloud', label: 'Cloud workloads', x: 740, y: 220, risk: 'high', layer: 'data', checks: ['Storage exposure', 'IAM policy drift', 'Misconfiguration scan'] },
  { id: 'bak', label: 'Backup & DR', x: 740, y: 340, risk: 'low', layer: 'data', checks: ['Backup integrity and restore test', 'DR and BCP readiness', 'Retention policy review'] },
]

const EDGES = [
  ['internet', 'waf'], ['waf', 'lb'], ['lb', 'app'], ['lb', 'iam'], ['lb', 'end'],
  ['app', 'db'], ['iam', 'cloud'], ['end', 'bak'], ['db', 'bak'], ['app', 'iam'],
]

const LAYERS = [
  { id: 'perimeter', label: 'Perimeter layer', x: 2, y: 156, w: 462, h: 128 },
  { id: 'application', label: 'Application layer', x: 482, y: 30, w: 156, h: 356 },
  { id: 'data', label: 'Data layer', x: 664, y: 30, w: 140, h: 356 },
]

const NW = 132, NH = 58
const RISK_META = {
  low: { label: 'Low risk', chip: 'text-emerald-800 bg-emerald-500/15', stroke: '#0f9f6e', find: 1 },
  med: { label: 'Medium risk', chip: 'text-amber-800 bg-amber-500/20', stroke: '#b7791f', find: 3 },
  high: { label: 'High risk', chip: 'text-rose-700 bg-rose-500/15', stroke: '#e11d48', find: 6 },
}

const rnd = (a, b) => a + Math.random() * (b - a)
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

export default function InfraTopology() {
  const [selId, setSelId] = useState('app')
  const [flat, setFlat] = useState(false)
  const [tilt, setTilt] = useState(null)
  const [metrics, setMetrics] = useState(() =>
    Object.fromEntries(NODES.map((n) => [n.id, { lat: Math.round(rnd(4, 30)), load: Math.round(rnd(20, 60)), risk: n.risk, find: RISK_META[n.risk].find }]))
  )

  const svgRef = useRef(null)
  const pathRefs = useRef([])
  const pktRefs = useRef([])
  const visRef = useRef(true)

  const nodeMap = useMemo(() => Object.fromEntries(NODES.map((n) => [n.id, n])), [])
  const edgePaths = useMemo(() => EDGES.map(([a, b]) => {
    const A = nodeMap[a], B = nodeMap[b]
    const x1 = A.x + (B.x > A.x ? NW / 2 : B.x < A.x ? -NW / 2 : 0)
    const x2 = B.x - (B.x > A.x ? NW / 2 : B.x < A.x ? -NW / 2 : 0)
    const y1 = A.y + (B.x === A.x ? (B.y > A.y ? NH / 2 : -NH / 2) : 0)
    const y2 = B.y - (B.x === A.x ? (B.y > A.y ? NH / 2 : -NH / 2) : 0)
    return x1 === x2 ? `M${x1} ${y1}L${x2} ${y2}` : `M${x1} ${y1}C${(x1 + x2) / 2} ${y1},${(x1 + x2) / 2} ${y2},${x2} ${y2}`
  }), [nodeMap])

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => { visRef.current = e.isIntersecting })
    io.observe(svg)

    const pkts = pathRefs.current.map((p) => ({ p, len: p ? p.getTotalLength() : 0, t: Math.random(), v: rnd(0.18, 0.34) }))
    let last = performance.now(), raf
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      if (!visRef.current || reduce) return
      pkts.forEach((pk, idx) => {
        const el = pktRefs.current[idx]
        if (!pk.p || !el || !pk.len) return
        pk.t = (pk.t + pk.v * dt) % 1
        const pt = pk.p.getPointAtLength(pk.t * pk.len)
        el.setAttribute('opacity', '1')
        el.setAttribute('cx', pt.x)
        el.setAttribute('cy', pt.y)
      })
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const mTimer = setInterval(() => {
      if (document.hidden) return
      setMetrics((prev) => {
        const next = { ...prev }
        for (const k of Object.keys(next)) {
          next[k] = { ...next[k], lat: Math.round(clamp(next[k].lat + rnd(-3, 3), 2, 60)), load: Math.round(clamp(next[k].load + rnd(-5, 5), 8, 92)) }
        }
        return next
      })
    }, 1800)

    const rTimer = setInterval(() => {
      if (document.hidden) return
      const keys = Object.keys(nodeMap)
      const id = keys[Math.floor(Math.random() * keys.length)]
      const order = ['low', 'med', 'high']
      setMetrics((prev) => {
        const cur = prev[id]
        const nextIdx = clamp(order.indexOf(cur.risk) + (Math.random() > 0.5 ? 1 : -1), 0, 2)
        const nextRisk = order[nextIdx]
        if (nextRisk === cur.risk) return prev
        return { ...prev, [id]: { ...cur, risk: nextRisk, find: Math.max(0, cur.find + (nextRisk === 'high' ? 2 : nextRisk === 'low' ? -2 : 0)) } }
      })
    }, 6000)

    return () => { clearInterval(mTimer); clearInterval(rTimer) }
  }, [nodeMap])

  const selected = nodeMap[selId]
  const selMet = metrics[selId]
  const selLayer = LAYERS.find((l) => l.id === selected.layer)
  const restTilt = flat ? [0, 0] : [14, -8]
  const [rx, ry] = tilt || restTilt

  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || flat || window.innerWidth <= 900 || e.target.closest('[data-node]')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setTilt([restTilt[0] - ny * 8, restTilt[1] + nx * 12])
  }

  return (
    <section id="infra" className="relative bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="Infrastructure view" title={<>See what an audit examines, <span className="text-grad">layer by layer.</span></>} sub="A typical enterprise estate, with simulated live health. Select any component to see the checks our auditors perform there." />

        <Reveal className="mt-8 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div onPointerMove={onMove} onPointerLeave={() => setTilt(null)} className="glass flex flex-col justify-between overflow-hidden rounded-2xl p-4" style={{ perspective: '1100px' }}>
            <svg ref={svgRef} viewBox="-16 14 842 400" className="h-auto w-full transition-transform duration-500 ease-out" style={{ transform: `rotateX(${rx}deg) rotateY(${ry}deg)` }} role="group" aria-label="Interactive infrastructure topology">
              <g aria-hidden="true">
                {LAYERS.map((l) => {
                  const active = selected.layer === l.id
                  return (
                    <g key={l.id}>
                      <rect x={l.x} y={l.y + 8} width={l.w} height={l.h} rx="16" fill="rgba(53,38,143,.06)" />
                      <rect x={l.x} y={l.y} width={l.w} height={l.h} rx="16" fill={active ? 'rgba(90,72,232,.07)' : 'rgba(244,243,251,.8)'} stroke={active ? 'rgba(90,72,232,.45)' : 'rgba(53,38,143,.14)'} />
                      <text x={l.x + 14} y={l.y + 24} fontSize="10" fontWeight="700" letterSpacing="1.6" fill={active ? '#5240e0' : '#5a5780'} style={{ textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>{l.label}</text>
                    </g>
                  )
                })}
              </g>
              <g>
                {edgePaths.map((d, i) => (
                  <g key={i}>
                    <path d={d} fill="none" stroke="rgba(90,72,232,.28)" strokeWidth="1.4" />
                    <path ref={(el) => { pathRefs.current[i] = el }} d={d} fill="none" stroke="rgba(90,72,232,.55)" strokeWidth="1.4" className="flow" />
                  </g>
                ))}
              </g>
              <g aria-hidden="true">
                {edgePaths.map((_, i) => <circle key={i} ref={(el) => { pktRefs.current[i] = el }} r="3" fill="#5a48e8" opacity="0" />)}
              </g>
              <g>
                {NODES.map((n) => {
                  const m = metrics[n.id], isSel = selId === n.id
                  return (
                    <g key={n.id} data-node="true" tabIndex={0} role="button" aria-label={`${n.label} — ${RISK_META[m.risk].label}. Show audit checks.`} aria-pressed={isSel}
                      transform={`translate(${n.x - NW / 2},${n.y - NH / 2})`} style={{ cursor: 'pointer' }}
                      onClick={() => setSelId(n.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSelId(n.id))}>
                      <rect width={NW} height={NH} rx="12" fill={isSel ? '#f1eeff' : '#ffffff'} stroke={RISK_META[m.risk].stroke} strokeWidth={isSel ? 2.5 : 1.5} />
                      <text x={NW / 2} y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#17133d">{n.label}</text>
                      <text x={NW / 2} y="43" textAnchor="middle" fontSize="10" fill="#6a678f" style={{ fontFamily: 'var(--font-mono)' }}>{m.lat}ms · {m.load}% load</text>
                    </g>
                  )
                })}
              </g>
            </svg>

            <div className="flex flex-wrap items-center gap-4 px-1.5 pt-3 font-mono text-[11px] uppercase tracking-wider text-slate-600">
              {Object.values(RISK_META).map((rm) => (
                <span key={rm.label} className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm border-2" style={{ borderColor: rm.stroke }} />{rm.label.replace(' risk', '')}</span>
              ))}
              <span className="ml-auto text-slate-400">Simulated values</span>
              <button type="button" onClick={() => setFlat((f) => !f)} aria-pressed={flat} className="rounded-md border border-[var(--color-line)] bg-[#f8f7fd] px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-tint">
                {flat ? '3D view' : 'Flat view'}
              </button>
            </div>
          </div>

          <aside aria-label="Selected component details" className="glass flex min-h-[400px] flex-col rounded-2xl p-6">
            <p className="eyebrow !mb-1">Selected component · {selLayer?.label}</p>
            <h3 className="text-2xl font-bold text-ink">{selected.label}</h3>
            <span className={`mt-2 self-start rounded px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${RISK_META[selMet.risk].chip}`}>{RISK_META[selMet.risk].label}</span>

            <div className="my-5 grid grid-cols-3 gap-2">
              {[['Latency', `${selMet.lat}ms`], ['Load', `${selMet.load}%`], ['Findings', selMet.find]].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-[var(--color-line)] bg-[#f6f5fd] px-3 py-2">
                  <b className="block font-mono text-[15px] tabular-nums text-ink">{v}</b>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{k}</span>
                </div>
              ))}
            </div>

            <p className="mb-2 font-mono text-[11px] uppercase tracking-[.2em] text-slate-500">What we audit here</p>
            <ul className="divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
              {selected.checks.map((c) => (
                <li key={c} className="flex items-center gap-2.5 py-2.5 text-sm text-slate-600"><span className="font-bold text-leaf">✓</span>{c}</li>
              ))}
            </ul>
            <p className="mt-auto pt-4 text-xs text-slate-400">Simulated values for illustration. A real audit measures your actual systems.</p>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
