import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Plus } from 'lucide-react'
import { DemoNote, SectionHead, Tag } from './ui'
import { capabilities } from '../data/products'
import { company } from '../data/services'

function Win({ title, children, className = '', accent = '#00D5FF' }) {
  return (
    <div className={`overflow-hidden rounded-xl border bg-surface shadow-[0_30px_70px_-30px_rgba(0,0,0,.9)] ${className}`} style={{ borderColor: `${accent}40` }}>
      <div className="flex items-center gap-2 border-b hair bg-white/[.03] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true"><i className="h-2 w-2 rounded-full bg-white/20" /><i className="h-2 w-2 rounded-full bg-white/20" /><i className="h-2 w-2 rounded-full bg-white/20" /></span>
        <span className="mx-auto truncate font-mono text-[10px] uppercase tracking-[.16em] text-muted">{title}</span>
      </div>
      {children}
    </div>
  )
}

const sev = { Critical: '#FF5C7A', High: '#FF9A47', Medium: '#FFB547', Low: '#00D5FF' }

function PreviewFindings({ accent }) {
  const rows = [['Web login form', 'SQL injection pattern', 'Critical'], ['API gateway', 'Broken authentication', 'High'], ['Customer portal', 'Reflected XSS', 'Medium'], ['Mobile app', 'Insecure local storage', 'Medium'], ['Web server', 'Server banner exposed', 'Low']]
  return (
    <Win title="VAPT · findings" accent={accent} className="w-full">
      <div className="p-4">
        <div className="mb-3 flex items-end gap-1" aria-hidden="true">{[3, 5, 4, 7, 6, 9, 5, 8, 6, 4, 7, 10].map((h, i) => <i key={i} className="flex-1 rounded-sm" style={{ height: h * 4, background: i === 11 ? accent : `${accent}55` }} />)}</div>
        <ul className="space-y-1.5">{rows.map(([a, b, s]) => <li key={b} className="grid grid-cols-[1fr_1.2fr_auto] items-center gap-2 rounded-md bg-white/[.03] px-2.5 py-1.5 text-[11.5px]"><span className="truncate text-muted">{a}</span><span className="truncate text-ink/90">{b}</span><span className="rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase" style={{ color: sev[s], background: `${sev[s]}18` }}>{s}</span></li>)}</ul>
      </div>
    </Win>
  )
}
function PreviewRules({ accent }) {
  const rows = [['101', 'Any', 'DMZ:443', 'Allow', 0], ['114', 'Any', 'DB-Tier:1433', 'Allow', 1], ['120', 'Mgmt-Net', 'Core:22', 'Allow', 0], ['133', 'Branch', 'Any', 'Allow', 1], ['140', 'Any', 'Any', 'Deny', 0]]
  return (
    <Win title="Firewall rule-base review" accent={accent} className="w-full">
      <div className="p-4 font-mono text-[11px]">
        <div className="grid grid-cols-[34px_1fr_1.2fr_46px] gap-2 border-b hair pb-1.5 text-[9.5px] uppercase tracking-wider text-muted"><span>ID</span><span>Source</span><span>Destination</span><span>Act</span></div>
        {rows.map(([id, s, d, a, flag]) => <div key={id} className={`grid grid-cols-[34px_1fr_1.2fr_46px] gap-2 border-b hair py-1.5 ${flag ? 'bg-risk/10' : ''}`}><span className="text-muted">{id}</span><span className="truncate text-ink/90">{s}</span><span className="truncate text-ink/90">{d}</span><span className={a === 'Deny' ? 'text-ok' : flag ? 'text-risk' : 'text-ink/90'}>{a}</span></div>)}
        <p className="mt-3 text-[10px] text-risk">2 rules flagged: over-permissive scope</p>
      </div>
    </Win>
  )
}
function PreviewMatrix({ accent }) {
  const cols = ['RBI', 'SEBI', 'IRDAI', 'UIDAI', 'ISO']
  const rows = ['Access control', 'Logging', 'Change mgmt', 'Backup & DR', 'Vendor risk']
  const gap = new Set(['0-3', '1-2', '2-1', '3-4', '4-0', '4-2'])
  return (
    <Win title="Compliance mapping" accent={accent} className="w-full">
      <div className="p-4">
        <div className="grid grid-cols-[88px_repeat(5,1fr)] gap-1.5 text-center font-mono text-[9.5px] uppercase tracking-wider text-muted"><span />{cols.map((c) => <span key={c}>{c}</span>)}</div>
        {rows.map((r, i) => <div key={r} className="mt-1.5 grid grid-cols-[88px_repeat(5,1fr)] items-center gap-1.5"><span className="truncate text-[11.5px] text-ink/90">{r}</span>{cols.map((c, j) => <span key={c} className={`flex h-6 items-center justify-center rounded ${gap.has(`${i}-${j}`) ? 'bg-amber/15 text-amber' : 'bg-ok/12 text-ok'}`}>{gap.has(`${i}-${j}`) ? <Plus size={12} className="rotate-45" aria-label="gap" /> : <Check size={12} aria-label="met" />}</span>)}</div>)}
      </div>
    </Win>
  )
}
function PreviewData({ accent }) {
  return (
    <Win title="Data protection · DPIA" accent={accent} className="w-full">
      <div className="p-4">
        <svg viewBox="0 0 320 130" className="h-auto w-full" aria-hidden="true">
          {[[40, 65], [160, 25], [160, 105], [280, 65]].map(([x, y], i) => <g key={i}><rect x={x - 28} y={y - 14} width="56" height="28" rx="6" fill="#0a121f" stroke={accent} strokeOpacity=".7" /><text x={x} y={y + 4} textAnchor="middle" fill="#F3F7FC" fontSize="9" fontFamily="JetBrains Mono, monospace">{['COLLECT', 'STORE', 'PROCESS', 'SHARE'][i]}</text></g>)}
          {[[68, 58, 132, 30], [68, 72, 132, 100], [188, 30, 252, 58], [188, 100, 252, 72]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} L${c} ${d}`} stroke={accent} strokeOpacity=".6" strokeDasharray="3 4" className="thread-flow" />)}
        </svg>
        <div className="mt-2 flex flex-wrap gap-1.5">{['Consent captured', 'Purpose limited', 'DPO assigned', 'Processor agreement'].map((t) => <Tag key={t} tone="ok">{t}</Tag>)}</div>
      </div>
    </Win>
  )
}
const PREVIEW = { findings: PreviewFindings, rules: PreviewRules, matrix: PreviewMatrix, data: PreviewData }

function Stage({ cap }) {
  const P = PREVIEW[cap.preview]
  return (
    <motion.div key={cap.id} initial={{ opacity: 0, rotateY: 14, x: 40 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} exit={{ opacity: 0, rotateY: -10, x: -30 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 1200 }} className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-6 rounded-[2rem] opacity-60 blur-3xl" style={{ background: `radial-gradient(circle at 60% 40%, ${cap.accent}33, transparent 70%)` }} aria-hidden="true" />
      <div className="relative">
        <Win title="workspace · back layer" accent={cap.accent} className="absolute -right-4 -top-6 w-[78%] opacity-60 sm:-right-8">
          <div className="space-y-2 p-4" aria-hidden="true">{[70, 90, 55, 80].map((w, i) => <i key={i} className="block h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />)}</div>
        </Win>
        <div className="relative mt-10"><P accent={cap.accent} /></div>
        <div className="floaty absolute -bottom-6 -left-3 w-[56%] rounded-xl border bg-surface2/95 p-3 shadow-2xl backdrop-blur sm:-left-8" style={{ borderColor: `${cap.accent}55` }}>
          <p className="font-mono text-[9.5px] uppercase tracking-[.2em] text-muted">Coverage</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><motion.i initial={{ width: 0 }} animate={{ width: '78%' }} transition={{ duration: 1, delay: 0.3 }} className="block h-full rounded-full" style={{ background: cap.accent }} /></div>
          <p className="mt-1.5 font-mono text-[10px] text-ink/80">Demonstration value</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function ProductsShowcase() {
  const [i, setI] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const cap = capabilities[i]
  const pick = (k) => { setI(k); setExpanded(false) }

  return (
    <section id="solutions" className="relative isolate overflow-hidden bg-surface py-24 lg:py-32">
      <div className="techgrid absolute inset-0 -z-10 opacity-30 [mask-image:radial-gradient(ellipse_at_70%_50%,#000_10%,transparent_70%)]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead index="05" label="Solutions & capabilities" title={<>Technology That Enables <span className="text-cyan-grad">Deeper Security Insights.</span></>} sub="AAA Technologies delivers its expertise as audit and assurance services. These are the capability areas behind them, shown through illustrative interfaces." />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <ul className="border-y hair" role="tablist" aria-label="Capabilities">
              {capabilities.map((c, k) => (
                <li key={c.id} className="border-b hair last:border-0">
                  <button role="tab" aria-selected={k === i} onClick={() => pick(k)} className="group relative flex w-full items-start gap-4 py-5 text-left">
                    <span className="mt-1 font-mono text-[11px] text-muted">{String(k + 1).padStart(2, '0')}</span>
                    <span className="flex-1">
                      <span className={`block font-display text-[19px] font-medium leading-snug tracking-tight transition-colors ${k === i ? 'text-white' : 'text-ink/60 group-hover:text-white'}`}>{c.name}</span>
                      <AnimatePresence initial={false}>{k === i && <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="block overflow-hidden text-[14px] leading-relaxed text-muted"><span className="block pt-1.5">{c.purpose}</span></motion.span>}</AnimatePresence>
                    </span>
                    {k === i && <motion.i layoutId="cap-bar" className="absolute inset-y-0 left-[-14px] w-[2px] rounded" style={{ background: c.accent, boxShadow: `0 0 12px ${c.accent}` }} aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div key={cap.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <p className="text-[15px] leading-relaxed text-muted">{cap.desc}</p>
                  <ul className="mt-4 space-y-2">{cap.features.map((f) => <li key={f} className="flex gap-2.5 text-[14px] text-ink/90"><Check size={15} className="mt-0.5 shrink-0" style={{ color: cap.accent }} aria-hidden="true" />{f}</li>)}</ul>
                </motion.div>
              </AnimatePresence>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button onClick={() => setExpanded((e) => !e)} aria-expanded={expanded} className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-[14px] font-semibold text-white transition hover:border-cyan/60 hover:bg-white/5">{expanded ? 'Hide details' : 'Explore capability'} <Plus size={15} className={`transition-transform ${expanded ? 'rotate-45' : ''}`} aria-hidden="true" /></button>
                <a href={`mailto:${company.email}?subject=${encodeURIComponent('Enquiry: ' + cap.name)}`} className="inline-flex items-center gap-1.5 px-1 py-3 text-[14px] font-semibold text-cyan underline-offset-4 hover:underline">Discuss this capability <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <div className="mt-4 rounded-xl border border-line bg-white/[.03] p-4 text-[13.5px] leading-relaxed text-muted">
                      <p className="font-mono text-[10.5px] uppercase tracking-[.2em] text-cyan">How it is delivered</p>
                      <p className="mt-2">Delivered by AAA Technologies auditors as part of an engagement: scoping, hands-on assessment, validated findings and a report mapped to the standards that apply to you.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="relative min-h-[420px] px-2 py-8 sm:px-6">
            <AnimatePresence mode="wait"><Stage key={cap.id} cap={cap} /></AnimatePresence>
          </div>
        </div>
        <div className="mt-10"><DemoNote>Interface previews are illustrative. AAA Technologies lists no named software products on its official website.</DemoNote></div>
      </div>
    </section>
  )
}
