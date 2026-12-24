import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, FileText } from 'lucide-react'

// Illustrative sample report UI: fictional data for design demonstration only.
const sevBars = [['Critical', 2, 'bg-rose-500'], ['High', 5, 'bg-orange-500'], ['Medium', 9, 'bg-amber-400'], ['Low', 12, 'bg-sky-400']]
const rows = [
  ['F-014', 'Administrative interface exposed to internet', 'Critical'],
  ['F-021', 'Outdated TLS configuration on web tier', 'High'],
  ['F-033', 'Excess privileges on database service account', 'High'],
  ['F-047', 'Firewall rule base contains unused rules', 'Medium'],
]
const sevCls = { Critical: 'bg-rose-50 text-rose-700 ring-rose-200', High: 'bg-orange-50 text-orange-700 ring-orange-200', Medium: 'bg-amber-50 text-amber-700 ring-amber-200' }
const statuses = ['Open', 'In remediation', 'Retest scheduled', 'Closed']
const statCls = { Open: 'text-slate-600', 'In remediation': 'text-brand', 'Retest scheduled': 'text-amber-700', Closed: 'text-emerald-700' }

export default function ReportMock() {
  const [st, setSt] = useState([0, 0, 1, 2])
  useEffect(() => {
    // Findings only move forward (Open -> In remediation -> Retest -> Closed); once all are closed the demo restarts.
    const t = setInterval(() => setSt((p) => {
      const open = p.map((v, k) => (v < 3 ? k : -1)).filter((k) => k >= 0)
      if (!open.length) return [0, 0, 1, 2]
      const i = open[Math.floor(Math.random() * open.length)]
      const n = [...p]; n[i] += 1; return n
    }), 2600)
    return () => clearInterval(t)
  }, [])
  const R = 40, C = 2 * Math.PI * R, score = 72

  return (
    <div className="relative">
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-xl border border-[var(--color-line)] bg-white shadow-[0_1px_2px_rgba(26,16,64,.06),0_12px_32px_-12px_rgba(53,38,143,.22),0_32px_64px_-32px_rgba(53,38,143,.18),inset_0_1px_0_rgba(255,255,255,.8)]">
        <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-tint/70 px-5 py-3">
          <div className="flex items-center gap-2.5"><span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand text-white"><FileText size={15} /></span><div><p className="text-[13px] font-semibold text-ink">IT Security Audit: Summary</p><p className="text-[11px] text-slate-500">Sample report · fictional data</p></div></div>
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">Illustrative</span>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-[auto_1fr]">
          <div className="relative h-[104px] w-[104px]">
            <svg viewBox="0 0 100 100" className="-rotate-90"><circle cx="50" cy="50" r={R} fill="none" stroke="#ecebf7" strokeWidth="9" />
              <motion.circle cx="50" cy="50" r={R} fill="none" stroke="#35268F" strokeWidth="9" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} whileInView={{ strokeDashoffset: C * (1 - score / 100) }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3, ease: 'easeOut' }} /></svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-2xl font-bold text-ink">{score}</span><span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Risk index</span></div>
          </div>
          <div className="space-y-2.5">
            {sevBars.map(([k, n, c], i) => (
              <div key={k} className="flex items-center gap-3 text-xs">
                <span className="w-14 font-medium text-slate-600">{k}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><motion.span className={`block h-full rounded-full ${c}`} initial={{ width: 0 }} whileInView={{ width: `${(n / 12) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 + i * 0.12 }} /></span>
                <span className="w-5 text-right font-semibold tabular-nums text-ink">{n}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="px-5 pb-5">
          <table className="w-full table-fixed text-left text-[12px]">
            <thead><tr className="border-y border-[var(--color-line)] text-[11px] uppercase tracking-wider text-slate-500"><th className="w-14 py-2 font-semibold">ID</th><th className="font-semibold">Finding</th><th className="w-[72px] font-semibold">Severity</th><th className="hidden w-[132px] font-semibold sm:table-cell">Status</th></tr></thead>
            <tbody className="divide-y divide-[var(--color-line)]">
              {rows.map(([id, f, s], i) => (
                <tr key={id}><td className="h-10 py-2.5 font-mono text-slate-500">{id}</td><td title={f} className="truncate pr-3 font-medium text-ink">{f}</td>
                  <td><span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ring-1 ${sevCls[s]}`}>{s}</span></td>
                  <td className={`hidden whitespace-nowrap font-medium sm:table-cell ${statCls[statuses[st[i]]]}`}>{statuses[st[i]]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="relative mt-4 inline-block rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(26,16,64,.06),0_10px_24px_-12px_rgba(53,38,143,.22)]">
        <p className="mb-2 text-[11px] font-semibold text-ink">Audit progress</p>
        <ol className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
          {['Discover', 'Assess', 'Identify', 'Report'].map((s, i) => (
            <li key={s} className="flex items-center gap-2">{i < 2 ? <CheckCircle2 size={14} className="text-leaf" /> : i === 2 ? <i className="pulse-dot h-3 w-3 rounded-full bg-brand" /> : <i className="h-3 w-3 rounded-full border border-slate-300" />}<span className={i < 3 ? 'text-ink' : 'text-slate-400'}>{s}</span>{i < 3 && <span className="h-px w-3 bg-slate-300" />}</li>
          ))}
        </ol>
      </div>
    </div>
  )
}
