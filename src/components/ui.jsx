import {
  Network, Cloud, Server, AppWindow, Database, Laptop, Radar, Bug, DatabaseZap, UserX, Settings2,
  KeyRound, Scale, ClipboardX, ShieldCheck, ScanSearch, FileCheck2, Landmark, LockKeyhole, ScrollText,
  Crosshair, BrickWall, Globe, ClipboardCheck, Building2, HeartPulse, Umbrella, ShoppingCart,
  GraduationCap, Zap, Store, Truck, TrendingUp, Shield, Users,
} from 'lucide-react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import logoUrl from '../assets/logo.png'
import { getView, closeView } from '../hooks/useSentinelView'

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 3D hover tilt with a moving light glare. Mouse only; disabled for touch and reduced-motion users.
export const Tilt = ({ children, className = '', max = 7 }) => {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5)
  const sx = useSpring(mx, { stiffness: 180, damping: 18 }), sy = useSpring(my, { stiffness: 180, damping: 18 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const gx = useTransform(sx, (v) => `${v * 100}%`), gy = useTransform(sy, (v) => `${v * 100}%`)
  const glare = useMotionTemplate`radial-gradient(260px circle at ${gx} ${gy}, rgba(120,100,255,.10), transparent 62%)`
  const glareOpacity = useSpring(0, { stiffness: 160, damping: 24 })
  const move = (e) => {
    if (e.pointerType !== 'mouse' || prefersReduced()) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); glareOpacity.set(1)
  }
  const leave = () => { mx.set(0.5); my.set(0.5); glareOpacity.set(0) }
  return (
    <div className={className} style={{ perspective: 900 }}>
      <motion.div onPointerMove={move} onPointerLeave={leave} style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative h-full will-change-transform">
        {children}
        <motion.span aria-hidden="true" style={{ background: glare, opacity: glareOpacity }} className="pointer-events-none absolute inset-0 rounded-xl" />
      </motion.div>
    </div>
  )
}

const map = {
  Network, Cloud, Server, AppWindow, Database, Laptop, Radar, Bug, DatabaseZap, UserX, Settings2,
  KeyRound, Scale, ClipboardX, ShieldCheck, ScanSearch, FileCheck2, Landmark, LockKeyhole, ScrollText,
  Crosshair, BrickWall, Globe, ClipboardCheck, Building2, HeartPulse, Umbrella, ShoppingCart,
  GraduationCap, Zap, Store, Truck, TrendingUp, Shield, Users,
}
export const Icon = ({ name, ...p }) => {
  const C = map[name] || Shield
  return <C aria-hidden="true" {...p} />
}

export const Reveal = ({ children, delay = 0, y = 24, className = '', as = 'div' }) => {
  const M = motion[as]
  return (
    <M
      className={className}
      style={{ transformPerspective: 900 }}
      initial={{ opacity: 0, y: y + 16, rotateX: 18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export const SectionHeading = ({ eyebrow, title, sub, align = 'left', className = '', dark = false }) => (
  <Reveal className={`${align === 'center' ? 'mx-auto text-center [&>p:first-child]:justify-center' : ''} max-w-3xl ${className}`}>
    <p className={`eyebrow mb-4 flex items-center gap-3 ${dark ? '!text-indigo-200' : ''}`}>
      <span className="flex h-2.5 gap-0.5" aria-hidden="true"><i className="w-2.5 bg-[#e2262b]" /><i className="w-2.5 bg-[#008253]" /><i className="w-2.5 bg-[#4a5bd6]" /></span>
      {eyebrow}
    </p>
    <h2 className={`text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[36px] ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
    {sub && <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-indigo-100/70' : 'text-slate-600'}`}>{sub}</p>}
  </Reveal>
)

export const scrollToId = (id) => {
  const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  // On the site an inner page may be open: return to the landing sections first, then scroll.
  if (getView()) { closeView(); setTimeout(go, 80) } else go()
}

export const navigateTo = (path) => {
  const next = path.startsWith('/') ? path : `/${path}`
  if (window.location.pathname !== next) {
    window.history.pushState({}, '', next)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  window.scrollTo({ top: 0, behavior: 'auto' })
}

export const Logo = ({ className = 'h-11 w-auto' }) => (
  <img src={logoUrl} alt="AAA Technologies — Assessment, Assurance, Accountability" className={className} />
)
