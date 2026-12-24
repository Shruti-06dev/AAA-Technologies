import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Activity, CheckCircle2, ShieldCheck, ShieldAlert, BadgeCheck, Gauge } from 'lucide-react'
import Globe from '../components/common/Globe'
import { scrollToId } from '../components/common/ui'
import { company, hero } from '../data/content'
import { useLiveFeed } from '../hooks/useLiveFeed'

const fade = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] } })
const sevCls = { critical: 'text-rose-300 bg-rose-500/15', high: 'text-orange-300 bg-orange-500/15', medium: 'text-amber-300 bg-amber-500/15', low: 'text-sky-300 bg-sky-500/15' }

function Spark({ data }) {
  const max = Math.max(...data, 1), w = 240, h = 40
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * (h - 6) - 3}`)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-10 w-full" preserveAspectRatio="none" aria-hidden="true">
      <polygon points={`0,${h} ${pts.join(' ')} ${w},${h}`} fill="rgba(143,132,255,.25)" />
      <polyline points={pts.join(' ')} fill="none" stroke="#a79eff" strokeWidth="1.5" />
    </svg>
  )
}

function Console() {
  const { events, total, blocked, flagged, series, onAttack } = useLiveFeed(4)
  const stats = { total, blocked, flagged }
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#0d0830]/85 text-slate-200 shadow-[0_40px_90px_-30px_rgba(0,0,0,.7)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-indigo-200/80"><Activity size={13} /> Security operations console</div>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-widest text-emerald-300"><i className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" /> Simulation</span>
      </div>
      <div className="grid md:grid-cols-[1fr_1fr]">
        <div className="relative aspect-square max-h-[300px] w-full min-h-[240px]">
          <Globe className="absolute inset-0 h-full w-full" onAttack={onAttack} />
          <div className="absolute bottom-2 left-4 flex gap-4 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-rose-400" />Attempt</span>
            <span className="flex items-center gap-1.5"><i className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Protected hub</span>
          </div>
        </div>
        <div className="flex flex-col border-t border-white/10 md:border-l md:border-t-0">
          <p className="px-4 pt-3 font-mono text-[11px] uppercase tracking-[.2em] text-slate-500">Sample event stream</p>
          <ul className="h-[306px] space-y-1.5 overflow-hidden px-3 py-2" aria-live="off">
            {events.map((e) => (
              <motion.li key={e.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="h-[66px] overflow-hidden rounded-md border border-white/[.07] bg-white/[.04] px-2.5 py-1.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500"><span>{e.time} · {e.origin}</span><span className={`rounded px-1.5 py-0.5 uppercase tracking-wider ${sevCls[e.sev]}`}>{e.sev}</span></div>
                <p title={e.msg} className="mt-0.5 truncate text-[12px] leading-snug text-slate-200">{e.msg}</p>
                <p className="font-mono text-[11px] text-emerald-300/90">→ {e.action}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(3,auto)_1fr] items-center gap-5 border-t border-white/10 px-4 py-2.5">
        {[['Events analysed', stats.total], ['Blocked', stats.blocked], ['Flagged', stats.flagged]].map(([k, v]) => (
          <div key={k}><p className="min-w-[3ch] font-mono text-lg tabular-nums text-white">{v}</p><p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{k}</p></div>
        ))}
        <Spark data={series} />
      </div>
      <p className="border-t border-white/10 px-4 py-1.5 text-center font-mono text-[11px] text-slate-500">Illustrative sample values — not live customer data.</p>
    </div>
  )
}

function AuditCard() {
  const steps = ['Discover', 'Assess', 'Identify', 'Report']
  return (
    <div className="absolute -bottom-[4.5rem] left-4 hidden rounded-lg bg-white px-4 py-3 shadow-xl shadow-black/40 lg:block">
      <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-ink"><ShieldCheck size={14} className="text-leaf" /> Audit in progress <span className="font-normal text-slate-400">· sample</span></p>
      <ol className="flex items-center gap-2 text-[11px] font-medium">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            {i < 2 ? <CheckCircle2 size={14} className="text-leaf" /> : i === 2 ? <i className="pulse-dot h-3 w-3 rounded-full bg-brand" /> : <i className="h-3 w-3 rounded-full border border-slate-300" />}
            <span className={i < 3 ? 'text-ink' : 'text-slate-400'}>{s}</span>{i < 3 && <span className="h-px w-3 bg-slate-300" />}
          </li>
        ))}
      </ol>
    </div>
  )
}

// Word-by-word rise-in for the headline.
function Words({ text, start = 0, shimmer = false }) {
  return text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden pb-1 align-bottom" aria-hidden="true">
      <motion.span className={`inline-block ${shimmer ? 'shimmer' : ''}`} initial={{ y: '110%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: start + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span>
    </span>
  ))
}

function Chip({ x, y, depth, icon: I, tone, label, value, className = '' }) {
  return (
    <motion.div style={{ x, y, z: depth }} className={`absolute hidden items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl md:flex ${className}`}>
      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}><I size={16} /></span>
      <span className="leading-tight"><span className="block font-mono text-[11px] uppercase tracking-widest text-indigo-200/80">{label}</span><span className="block text-sm font-bold text-white">{value}</span></span>
    </motion.div>
  )
}

// 3D scene: console tilts in perspective and follows the pointer; chips float at different depths (parallax).
function Scene() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 16 }), sy = useSpring(my, { stiffness: 80, damping: 16 })
  const rotateY = useTransform(sx, [-0.5, 0.5], reduce ? [0, 0] : [-22, -2])
  const rotateX = useTransform(sy, [-0.5, 0.5], reduce ? [0, 0] : [14, -2])
  const c1x = useTransform(sx, [-0.5, 0.5], [-26, 26]), c1y = useTransform(sy, [-0.5, 0.5], [-18, 18])
  const c2x = useTransform(sx, [-0.5, 0.5], [34, -34]), c2y = useTransform(sy, [-0.5, 0.5], [22, -22])
  const c3x = useTransform(sx, [-0.5, 0.5], [-44, 44]), c3y = useTransform(sy, [-0.5, 0.5], [-30, 30])
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => { mx.set(0); my.set(0) }
  return (
    <div onPointerMove={move} onPointerLeave={leave} className="relative py-6 lg:py-10" style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative">
        <div className={reduce ? '' : 'scene-float'} style={{ transformStyle: 'preserve-3d' }}>
          <Console />
          <AuditCard />
        </div>
        <Chip x={c1x} y={c1y} depth={90} icon={ShieldAlert} tone="bg-rose-500/25 text-rose-200" label="Blocked · sample" value="1,284" className="-left-8 top-6 lg:-left-14" />
        <Chip x={c2x} y={c2y} depth={130} icon={BadgeCheck} tone="bg-emerald-500/25 text-emerald-200" label="Credential" value="CERT-In empanelled" className="-right-4 top-24 lg:-right-10" />
        <Chip x={c3x} y={c3y} depth={170} icon={Gauge} tone="bg-indigo-400/30 text-indigo-100" label="Risk · sample" value="72 → 38" className="-right-2 bottom-10 lg:-right-8" />
      </motion.div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0a0722] text-white">
      <img src="/img/photos/banner0.png" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0722] via-[#0a0722]/85 to-[#0a0722]/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0722] via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 opacity-25" aria-hidden="true" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 60% 40%, #000 10%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 60% 40%, #000 10%, transparent 70%)' }} />
      <div className="orb-drift absolute -top-24 right-[-6%] h-[520px] w-[520px] rounded-full bg-[#4a3bc0]/45 blur-[140px]" aria-hidden="true" />
      <div className="orb-drift orb-b absolute bottom-[-100px] left-[-5%] h-[320px] w-[420px] rounded-full bg-[#008253]/35 blur-[120px]" aria-hidden="true" />
      <div className="grid-floor" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-none items-center gap-10 px-[clamp(1.125rem,4.5vw,5.5rem)] pb-14 pt-32 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pb-24 lg:pt-36">
        <div>
          <motion.p {...fade(0.05)} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[.14em] text-indigo-100">
            <i className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" /> {hero.pill}
          </motion.p>
          <h1 className="mt-5 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl xl:text-[50px]" aria-label="India's Premier Cyber Security Audit & Consulting Firm">
            <Words text="India's Premier Cyber Security" start={0.15} />
            <Words text="Audit & Consulting" start={0.5} shimmer />
            <Words text="Firm" start={0.8} />
          </h1>
          <motion.p {...fade(0.28)} className="mt-4 max-w-xl text-base leading-relaxed text-indigo-100/80">{hero.lead}</motion.p>
          <motion.div {...fade(0.4)} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollToId('services')} className="group inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-[#35268F] shadow-lg shadow-black/30 transition hover:-translate-y-0.5">See All Services <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" /></button>
            <a href={`mailto:${company.email}?subject=Free%20Assessment%20Request`} className="inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10">Request a Free Assessment</a>
            <button onClick={() => scrollToId('report')} className="inline-flex items-center justify-center rounded-md px-4 py-3 font-semibold text-indigo-100 underline-offset-4 transition hover:text-white hover:underline">See a sample report</button>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 36, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} className="relative">
          <Scene />
        </motion.div>
      </div>
    </section>
  )
}
