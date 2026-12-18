import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bug, ClipboardCheck, Database, Flame, Globe2, Network, ScanSearch, ShieldCheck } from 'lucide-react'
import { DemoNote, SectionHead, Tag } from './ui'

const C = { Critical: '#FF5C7A', High: '#FF9A47', Medium: '#FFB547', Low: '#00D5FF' }

// All values below are demonstration data
const MODULES = [
  { id: 'va', label: 'Vulnerability Assessment', icon: ScanSearch, progress: 92, sev: [1, 4, 9, 13], rem: [11, 8, 4, 8],
    findings: [['VA-201', 'Unpatched service on DMZ host', 'Perimeter', 'High', 'In remediation'], ['VA-207', 'Weak TLS protocol enabled', 'Web tier', 'Medium', 'Open'], ['VA-213', 'Default credentials on device', 'Network', 'Critical', 'Open']],
    checks: [['Asset inventory validated', true], ['Authenticated scan completed', true], ['False positives reviewed', true], ['Retest of high findings', false]] },
  { id: 'pt', label: 'Penetration Testing', icon: Bug, progress: 74, sev: [2, 3, 5, 6], rem: [6, 5, 3, 2],
    findings: [['PT-104', 'Privilege escalation path found', 'Internal', 'Critical', 'Open'], ['PT-109', 'Session fixation in portal', 'Application', 'High', 'In remediation'], ['PT-116', 'Verbose error messages', 'Application', 'Low', 'Closed']],
    checks: [['Rules of engagement signed', true], ['External test completed', true], ['Internal test completed', false], ['Exploit evidence archived', true]] },
  { id: 'net', label: 'Network Security Testing', icon: Network, progress: 85, sev: [0, 3, 7, 9], rem: [8, 6, 3, 2],
    findings: [['NS-310', 'Flat network segment for servers', 'Core', 'High', 'Open'], ['NS-318', 'SNMP community string default', 'Switching', 'Medium', 'In remediation'], ['NS-322', 'Unused VLAN trunk ports', 'Access', 'Low', 'Closed']],
    checks: [['Topology reviewed', true], ['Segmentation tested', true], ['Management plane reviewed', true], ['VPN configuration review', false]] },
  { id: 'fw', label: 'Firewall Assessment', icon: Flame, progress: 96, sev: [0, 2, 6, 5], rem: [3, 4, 2, 4],
    findings: [['FW-021', 'Any-to-any allow rule present', 'Perimeter', 'High', 'In remediation'], ['FW-034', 'Unused rules not removed', 'Perimeter', 'Medium', 'Open'], ['FW-039', 'Logging disabled on rule', 'Internal', 'Medium', 'Retest']],
    checks: [['Rule base exported', true], ['Rule hit analysis', true], ['Change records matched', true], ['Retest after clean-up', true]] },
  { id: 'app', label: 'Application Security Testing', icon: Globe2, progress: 68, sev: [2, 5, 8, 7], rem: [9, 6, 4, 3],
    findings: [['AP-402', 'SQL injection in search', 'Web', 'Critical', 'Open'], ['AP-411', 'Broken access control on API', 'API', 'High', 'In remediation'], ['AP-420', 'Insecure local storage', 'Mobile', 'Medium', 'Open']],
    checks: [['Authentication tests', true], ['Authorisation tests', true], ['Input validation tests', false], ['Mobile client review', false]] },
  { id: 'db', label: 'Database Security Assessment', icon: Database, progress: 81, sev: [1, 3, 4, 6], rem: [5, 4, 3, 2],
    findings: [['DB-502', 'Service account over-privileged', 'Database', 'High', 'In remediation'], ['DB-508', 'Sensitive columns unencrypted', 'Database', 'Critical', 'Open'], ['DB-515', 'Audit logging incomplete', 'Database', 'Medium', 'Open']],
    checks: [['Hardening baseline compared', true], ['Privilege review', true], ['Encryption review', false], ['Activity monitoring review', true]] },
  { id: 'comp', label: 'Compliance Review', icon: ClipboardCheck, progress: 88, sev: [0, 2, 8, 10], rem: [7, 5, 4, 4],
    findings: [['CR-601', 'Access review evidence missing', 'Governance', 'Medium', 'Open'], ['CR-606', 'Retention policy gap', 'Governance', 'Low', 'In remediation'], ['CR-612', 'Incident runbook not updated', 'Operations', 'Medium', 'Retest']],
    checks: [['Requirements mapped', true], ['Control evidence sampled', true], ['Gaps documented', true], ['Management responses recorded', false]] },
]
const STATUS = ['Open', 'In remediation', 'Retest', 'Closed']
const sum = (a) => a.reduce((x, y) => x + y, 0)

function Card({ title, children, className = '' }) {
  return <div className={`rounded-xl border hair bg-obsidian/55 p-4 ${className}`}><p className="mb-3 font-mono text-[10px] uppercase tracking-[.2em] text-muted">{title}</p>{children}</div>
}

export default function SecurityAssessmentLab() {
  const [id, setId] = useState('va')
  const [run, setRun] = useState(0)
  const m = MODULES.find((x) => x.id === id)

  // Demonstration of an "assessment running": progress fills when a module is selected
  useEffect(() => {
    setRun(0)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setRun(m.progress); return }
    const t = setInterval(() => setRun((r) => { if (r >= m.progress) { clearInterval(t); return m.progress } return Math.min(m.progress, r + 3) }), 28)
    return () => clearInterval(t)
  }, [m])

  const sevTotal = sum(m.sev)
  const R = 38, CIR = 2 * Math.PI * R
  const kpis = [['Total findings', sevTotal], ['Critical + High', m.sev[0] + m.sev[1]], ['Remediated', `${Math.round((m.rem[3] / sum(m.rem)) * 100)}%`], ['Checkpoints met', `${m.checks.filter((c) => c[1]).length}/${m.checks.length}`]]

  return (
    <section id="lab" className="relative isolate overflow-hidden bg-obsidian py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 -z-10 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-azure/15 blur-[160px]" aria-hidden="true" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead index="06" label="Security assessment lab" title={<>From Security Assessment to <span className="text-cyan-grad">Actionable Intelligence.</span></>} sub="Seven assessment modules feed one picture of risk, progress and remediation. Choose a module to inspect its demonstration results." />

        <div className="panel mt-12 overflow-hidden rounded-3xl">
          <div className="flex items-center justify-between border-b hair bg-white/[.03] px-4 py-3">
            <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[.18em] text-muted"><ShieldCheck size={15} className="text-cyan" aria-hidden="true" /> Assessment workspace</p>
            <Tag tone="amber">Demonstration data</Tag>
          </div>
          <div className="grid lg:grid-cols-[250px_minmax(0,1fr)]">
            <nav aria-label="Assessment modules" className="flex gap-1 overflow-x-auto border-b hair p-2 scrollbar-none lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-3">
              {MODULES.map((x) => {
                const I = x.icon
                return (
                  <button key={x.id} onClick={() => setId(x.id)} aria-current={x.id === id ? 'true' : undefined} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition lg:w-full ${x.id === id ? 'bg-cyan/12 text-white ring-1 ring-cyan/40' : 'text-muted hover:bg-white/5 hover:text-white'}`}>
                    <I size={16} className={x.id === id ? 'text-cyan' : ''} aria-hidden="true" /><span className="whitespace-nowrap lg:whitespace-normal">{x.label}</span>
                  </button>
                )
              })}
            </nav>

            <div className="min-w-0 space-y-3 p-4 sm:p-5">
              <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {kpis.map(([k, v]) => <div key={k} className="rounded-xl border hair bg-obsidian/55 px-4 py-3"><p className="font-display text-3xl font-semibold tabular-nums tracking-tight text-white">{v}</p><p className="font-mono text-[10px] uppercase tracking-[.16em] text-muted">{k}</p></div>)}
              </div>

              <div className="grid gap-3 xl:grid-cols-[1.2fr_0.8fr_1fr]">
                <Card title="Risk severity distribution">
                  <div className="flex h-7 overflow-hidden rounded-md" role="img" aria-label="Severity distribution bar">
                    {Object.keys(C).map((k, i) => <motion.div key={k} layout animate={{ flexGrow: Math.max(m.sev[i], 0.0001) }} transition={{ duration: 0.6 }} className="min-w-0" style={{ background: C[k] }} />)}
                  </div>
                  <ul className="mt-3 grid grid-cols-2 gap-y-1.5 text-[12px]">{Object.keys(C).map((k, i) => <li key={k} className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: C[k] }} aria-hidden="true" /><span className="text-muted">{k}</span><b className="font-mono text-white">{m.sev[i]}</b></li>)}</ul>
                </Card>
                <Card title="Assessment progress">
                  <div className="flex items-center gap-4">
                    <div className="relative h-[92px] w-[92px] shrink-0">
                      <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true"><circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="9" /><circle cx="50" cy="50" r={R} fill="none" stroke="#00D5FF" strokeWidth="9" strokeLinecap="round" strokeDasharray={CIR} strokeDashoffset={CIR * (1 - run / 100)} /></svg>
                      <div className="absolute inset-0 flex items-center justify-center font-display text-xl font-semibold tabular-nums text-white">{run}%</div>
                    </div>
                    <p className="text-[12.5px] leading-relaxed text-muted">{run < m.progress ? 'Assessment running…' : 'Assessment evidence collected.'}</p>
                  </div>
                </Card>
                <Card title="Remediation status">
                  <ul className="space-y-2">{STATUS.map((s, i) => <li key={s} className="grid grid-cols-[96px_1fr_24px] items-center gap-2 text-[12px]"><span className="text-muted">{s}</span><span className="h-1.5 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-gradient-to-r from-azure to-cyan transition-all duration-700" style={{ width: `${(m.rem[i] / Math.max(...m.rem)) * 100}%` }} /></span><b className="text-right font-mono text-white">{m.rem[i]}</b></li>)}</ul>
                </Card>
              </div>

              <div className="grid gap-3 xl:grid-cols-[1.5fr_1fr]">
                <Card title="Security findings">
                  <div className="overflow-x-auto"><table className="w-full min-w-[460px] table-fixed text-left text-[12px]">
                    <thead><tr className="border-b hair font-mono text-[9.5px] uppercase tracking-wider text-muted"><th className="w-[62px] pb-2">ID</th><th className="pb-2">Finding</th><th className="hidden w-[84px] pb-2 sm:table-cell">Area</th><th className="w-[70px] pb-2">Severity</th><th className="w-[104px] pb-2">Status</th></tr></thead>
                    <AnimatePresence mode="wait">
                      <motion.tbody key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                        {m.findings.map(([fid, t, a, s, st]) => <tr key={fid} className="h-10 border-b hair last:border-0"><td className="font-mono text-muted">{fid}</td><td className="truncate pr-3 text-ink/90" title={t}>{t}</td><td className="hidden truncate text-muted sm:table-cell">{a}</td><td><span className="rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase" style={{ color: C[s], background: `${C[s]}18` }}>{s}</span></td><td className="truncate text-muted">{st}</td></tr>)}
                      </motion.tbody>
                    </AnimatePresence>
                  </table></div>
                </Card>
                <Card title="Compliance checkpoints">
                  <ul className="space-y-2.5">{m.checks.map(([t, ok]) => <li key={t} className="flex items-start gap-2.5 text-[12.5px] text-ink/90"><span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${ok ? 'border-ok/60 bg-ok/15 text-ok' : 'border-line text-muted'}`}>{ok ? '✓' : ''}</span>{t}</li>)}</ul>
                </Card>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5"><DemoNote>All figures are demonstration data. No assessment is being performed.</DemoNote></div>
      </div>
    </section>
  )
}
