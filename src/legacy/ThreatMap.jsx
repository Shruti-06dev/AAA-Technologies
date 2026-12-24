import { motion } from 'framer-motion'
import Globe from '../components/common/Globe'
import { SectionHeading, Reveal } from '../components/common/ui'
import { threats } from '../data/content'
import { useLiveFeed } from '../hooks/useLiveFeed'

const sevCls = { critical: 'text-rose-300 bg-rose-500/15', high: 'text-orange-300 bg-orange-500/15', medium: 'text-amber-300 bg-amber-500/15', low: 'text-sky-300 bg-sky-500/15' }
export default function ThreatMap() {
  const { events, counts, total, blocked, flagged, onAttack } = useLiveFeed(4)
  const stats = { total, blocked, flagged }
  const max = Math.max(1, ...Object.values(counts))

  return (
    <section id="visibility" className="relative overflow-hidden bg-gradient-to-b from-[#1a1050] to-[#0a0722] py-8 text-slate-200 lg:py-10">
      <div className="absolute -left-32 top-0 h-[420px] w-[520px] rounded-full bg-[#4a3bc0]/30 blur-[140px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-none items-center gap-8 px-[clamp(1.125rem,4.5vw,5.5rem)] lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <Reveal className="relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="absolute inset-0 rounded-full border border-white/10" aria-hidden="true" />
          <Globe className="absolute inset-0 h-full w-full" onAttack={onAttack} />
          <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-rose-400" />Attempt</span>
            <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Protected hub</span>
          </div>
        </Reveal>

        <div className="min-w-0">
          <SectionHeading dark eyebrow="Visibility" title={<>Understand risks before they become <span className="text-[#a99bff]">threats.</span></>} sub="Eight threat vectors an audit examines, shown with sample values. Illustrative only: no real threat data or customer systems." />
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[['Events analysed', stats.total], ['Blocked', stats.blocked], ['Flagged', stats.flagged]].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-white/10 bg-white/[.04] px-4 py-2.5"><p className="font-mono text-xl tabular-nums text-white">{v}</p><p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{k}</p></div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {threats.map((t) => (
              <div key={t.id} className="min-w-0 text-[11px] text-slate-400">
                <div className="flex justify-between gap-2"><span className="truncate">{t.label}</span><span className="font-mono tabular-nums text-slate-200">{counts[t.id]}</span></div>
                <span className="mt-1 block h-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-gradient-to-r from-indigo-400 to-rose-400" style={{ width: `${(counts[t.id] / max) * 100}%`, transition: 'width .6s ease' }} /></span>
              </div>
            ))}
          </div>
          <ul className="mt-4 h-[210px] space-y-1.5 overflow-hidden" aria-label="Simulated event stream" aria-live="off">
            {events.map((e) => (
              <motion.li key={e.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="grid h-[48px] overflow-hidden grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border border-white/[.07] bg-white/[.04] px-3 py-1.5">
                <span className="font-mono text-[11px] text-slate-500">{e.time}</span>
                <span className="min-w-0"><span className="block truncate text-[12.5px] text-slate-100">{e.msg}</span><span className="font-mono text-[11px] text-slate-500">{threats.find((t) => t.id === e.cat).label} · {e.origin} · <span className="text-emerald-300/90">{e.action}</span></span></span>
                <span className={`rounded px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${sevCls[e.sev]}`}>{e.sev}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
