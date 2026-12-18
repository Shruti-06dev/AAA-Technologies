import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Check, ChevronRight } from 'lucide-react'
import { DemoNote, SectionHead, Tag } from './ui'
import { auditDomains, lifecycle, offerings } from '../data/services'

const FOCUS = { discover: 'scope', assess: 'controls', identify: 'risk', validate: 'findings', report: 'compliance', improve: 'remediation' }
const SEV = [['Critical', 2, '#FF5C7A'], ['High', 6, '#FF9A47'], ['Medium', 11, '#FFB547'], ['Low', 14, '#00D5FF']]
const CONTROLS = [['Network', 82], ['Applications', 64], ['Database', 71], ['Identity & access', 58], ['Physical & DC', 90]]
const FINDINGS = [
  ['F-014', 'Administrative interface exposed to internet', 'Critical', '#FF5C7A'],
  ['F-021', 'Outdated TLS configuration on web tier', 'High', '#FF9A47'],
  ['F-033', 'Excess privileges on database service account', 'High', '#FF9A47'],
  ['F-047', 'Firewall rule base contains unused rules', 'Medium', '#FFB547'],
]
const COMPLIANCE = [['RBI', 88], ['SEBI', 84], ['IRDAI', 79], ['ISO 27001', 91], ['DPDP', 66]]
const REMEDIATION = ['Restrict admin interface to a management network', 'Enforce TLS 1.2+ and remove weak ciphers', 'Apply least privilege to service accounts']

function Panel({ id, focus, title, children, className = '' }) {
  const on = focus === id
  return (
    <div className={`relative rounded-xl border bg-obsidian/60 p-4 transition-all duration-500 ${on ? 'border-cyan/70 shadow-[0_0_0_1px_rgba(0,213,255,.35),0_0_40px_-10px_rgba(0,213,255,.45)]' : 'border-line opacity-60'} ${className}`}>
      <p className={`mb-3 font-mono text-[10px] uppercase tracking-[.2em] ${on ? 'text-cyan' : 'text-muted'}`}>{title}</p>
      {children}
    </div>
  )
}

function Console({ stage }) {
  const focus = FOCUS[lifecycle[stage].id]
  const total = SEV.reduce((a, s) => a + s[1], 0)
  let acc = 0
  const C = 2 * Math.PI * 34
  return (
    <div className="panel overflow-hidden rounded-3xl">
      <div className="flex items-center justify-between border-b hair bg-white/[.03] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-risk/80" /><i className="h-2.5 w-2.5 rounded-full bg-amber/80" /><i className="h-2.5 w-2.5 rounded-full bg-ok/80" /></div>
        <p className="font-mono text-[10.5px] uppercase tracking-[.18em] text-muted">Audit console · demo engagement</p>
        <Tag tone="amber">Demo data</Tag>
      </div>
      <div className="h-[3px] bg-white/5"><motion.div className="h-full bg-gradient-to-r from-cyan to-azure" animate={{ width: `${((stage + 1) / lifecycle.length) * 100}%` }} transition={{ duration: 0.6 }} /></div>
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        <Panel id="scope" focus={focus} title="Assessment scope">
          <dl className="space-y-2 text-[13px]">
            {[['Systems in scope', '148'], ['Applications', '12'], ['Locations', '3'], ['Standards', 'ISO 27001, RBI']].map(([k, v]) => <div key={k} className="flex justify-between gap-2 border-b hair pb-1.5 last:border-0"><dt className="text-muted">{k}</dt><dd className="font-mono text-white">{v}</dd></div>)}
          </dl>
        </Panel>
        <Panel id="risk" focus={focus} title="Risk classification">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 90 90" className="h-[88px] w-[88px] shrink-0 -rotate-90" aria-hidden="true">
              <circle cx="45" cy="45" r="34" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="10" />
              {SEV.map(([k, n, c]) => { const len = (n / total) * C, o = -acc; acc += len; return <circle key={k} cx="45" cy="45" r="34" fill="none" stroke={c} strokeWidth="10" strokeDasharray={`${len - 1.5} ${C}`} strokeDashoffset={o} /> })}
            </svg>
            <ul className="space-y-1 text-[12px]">{SEV.map(([k, n, c]) => <li key={k} className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: c }} aria-hidden="true" /><span className="w-14 text-muted">{k}</span><b className="font-mono text-white">{n}</b></li>)}</ul>
          </div>
        </Panel>
        <Panel id="compliance" focus={focus} title="Compliance mapping">
          <ul className="space-y-2">{COMPLIANCE.map(([k, v]) => <li key={k} className="grid grid-cols-[64px_1fr_32px] items-center gap-2 text-[12px]"><span className="text-muted">{k}</span><span className="h-1.5 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-gradient-to-r from-ok to-cyan" style={{ width: `${v}%` }} /></span><b className="text-right font-mono text-white">{v}%</b></li>)}</ul>
        </Panel>
        <Panel id="controls" focus={focus} title="Security control evaluation">
          <ul className="space-y-2">{CONTROLS.map(([k, v]) => <li key={k} className="grid grid-cols-[96px_1fr_32px] items-center gap-2 text-[12px]"><span className="truncate text-muted">{k}</span><span className="h-1.5 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-gradient-to-r from-azure to-cyan" style={{ width: `${v}%` }} /></span><b className="text-right font-mono text-white">{v}%</b></li>)}</ul>
        </Panel>
        <Panel id="findings" focus={focus} title="Vulnerability findings" className="sm:col-span-2">
          <table className="w-full table-fixed text-left text-[12px]">
            <tbody>
              {FINDINGS.map(([id, t, s, c]) => <tr key={id} className="border-b hair last:border-0"><td className="w-14 py-2 font-mono text-muted">{id}</td><td className="truncate pr-3 text-ink/90" title={t}>{t}</td><td className="w-[72px]"><span className="rounded px-1.5 py-0.5 font-mono text-[10px] uppercase" style={{ color: c, background: `${c}18` }}>{s}</span></td></tr>)}
            </tbody>
          </table>
        </Panel>
        <Panel id="remediation" focus={focus} title="Remediation recommendations" className="sm:col-span-3">
          <ol className="grid gap-2 sm:grid-cols-3">{REMEDIATION.map((r, i) => <li key={r} className="flex gap-3 rounded-lg bg-white/[.03] p-3 text-[12.5px] text-ink/90"><span className="font-mono text-cyan">{String(i + 1).padStart(2, '0')}</span>{r}</li>)}</ol>
        </Panel>
      </div>
    </div>
  )
}

export default function CybersecurityAudit() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-15% 0px' })
  const [stage, setStage] = useState(0)
  const [manual, setManual] = useState(false)
  const [open, setOpen] = useState(0)

  useEffect(() => {
    if (reduce || manual || !inView) return
    const t = setInterval(() => setStage((s) => (s + 1) % lifecycle.length), 3600)
    return () => clearInterval(t)
  }, [reduce, manual, inView])

  return (
    <section id="audit" className="relative isolate overflow-hidden bg-obsidian py-24 lg:py-32">
      <div className="absolute right-0 top-0 -z-10 h-[520px] w-[520px] rounded-full bg-violet/15 blur-[150px]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead index="04" label="Audit & assurance" title={<>Intelligence-Driven Audits. <span className="text-cyan-grad">Stronger Security Posture.</span></>} sub="From a first scoping conversation to a re-tested fix, every engagement follows one lifecycle. Watch the illustrative console follow it." />

        <div ref={ref} className="mt-12">
          <ol className="relative grid grid-cols-3 gap-y-6 sm:grid-cols-6" aria-label="Audit lifecycle">
            <div className="absolute left-[8%] right-[8%] top-[19px] hidden h-px bg-line sm:block" aria-hidden="true" />
            {lifecycle.map((s, i) => (
              <li key={s.id} className="relative text-center">
                <button onClick={() => { setManual(true); setStage(i) }} aria-current={i === stage ? 'step' : undefined} className="group mx-auto flex flex-col items-center gap-2.5">
                  <span className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border font-mono text-[12px] transition-all duration-500 ${i === stage ? 'scale-110 border-cyan bg-cyan text-obsidian shadow-[0_0_30px_-4px_rgba(0,213,255,.8)]' : i < stage ? 'border-ok/60 bg-ok/10 text-ok' : 'border-line bg-surface text-muted group-hover:text-white'}`}>{i < stage ? <Check size={15} /> : String(i + 1).padStart(2, '0')}</span>
                  <span className={`font-mono text-[11px] uppercase tracking-[.18em] ${i === stage ? 'text-cyan' : 'text-muted'}`}>{s.label}</span>
                </button>
              </li>
            ))}
          </ol>
          <AnimatePresence mode="wait">
            <motion.p key={stage} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mx-auto mt-5 min-h-[3rem] max-w-2xl text-center text-[15px] text-muted" aria-live="polite">
              <span className="text-white">{lifecycle[stage].label}.</span> {lifecycle[stage].desc}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[.24em] text-cyan">Audit offerings</p>
            <ul className="divide-y divide-[var(--color-line)] border-y hair">
              {offerings.map((o, i) => {
                const isOpen = open === i
                return (
                  <li key={o.id}>
                    <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="group flex w-full items-center gap-4 py-4 text-left">
                      <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                      <span className={`flex-1 font-display text-[18px] font-medium tracking-tight transition-colors ${isOpen ? 'text-white' : 'text-ink/80 group-hover:text-white'}`}>{o.title}</span>
                      <ChevronRight size={18} className={`text-muted transition-transform duration-300 ${isOpen ? 'rotate-90 text-cyan' : ''}`} aria-hidden="true" />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                          <p className="pb-3 pl-9 pr-2 text-[14px] leading-relaxed text-muted">{o.desc}</p>
                          <ul className="flex flex-wrap gap-1.5 pb-5 pl-9">{o.domains.map((d) => <li key={d}><Tag tone="mute">{d}</Tag></li>)}</ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
            <p className="mb-3 mt-8 font-mono text-[11px] uppercase tracking-[.24em] text-cyan">Technical audit domains</p>
            <ul className="flex flex-wrap gap-2">{auditDomains.map((d) => <li key={d} className="rounded-lg border border-line bg-white/[.03] px-3 py-1.5 text-[12.5px] text-ink/90 transition hover:border-cyan/50 hover:text-white">{d}</li>)}</ul>
          </div>
          <div>
            <Console stage={stage} />
            <div className="mt-4"><DemoNote>Demonstration data. This page does not perform a security audit.</DemoNote></div>
          </div>
        </div>
      </div>
    </section>
  )
}
