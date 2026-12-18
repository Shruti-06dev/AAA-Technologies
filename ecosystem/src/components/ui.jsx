import { motion, useReducedMotion } from 'framer-motion'

export const useMotionOk = () => !useReducedMotion()

export const Reveal = ({ children, delay = 0, y = 28, className = '', as = 'div', once = true }) => {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

// Editorial section header: index number, hairline, and a large display title
export function SectionHead({ index, label, title, sub, className = '' }) {
  return (
    <Reveal className={`max-w-4xl ${className}`}>
      <div className="mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[.28em] text-cyan">
        <span>{index}</span>
        <span className="h-px w-12 bg-cyan/50" aria-hidden="true" />
        <span className="text-muted">{label}</span>
      </div>
      <h2 className="font-display text-[clamp(30px,4.6vw,56px)] font-semibold leading-[1.04] tracking-[-0.03em] text-metal">{title}</h2>
      {sub && <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[17px]">{sub}</p>}
    </Reveal>
  )
}

export const Tag = ({ children, tone = 'cyan' }) => {
  const t = { cyan: 'border-cyan/30 bg-cyan/10 text-cyan', amber: 'border-amber/30 bg-amber/10 text-amber', risk: 'border-risk/30 bg-risk/10 text-risk', ok: 'border-ok/30 bg-ok/10 text-ok', violet: 'border-violet/30 bg-violet/10 text-violet', mute: 'border-line bg-white/5 text-muted' }[tone]
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[.14em] ${t}`}>{children}</span>
}

export const DemoNote = ({ children }) => (
  <p className="inline-flex items-center gap-2 rounded-md border border-amber/25 bg-amber/5 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[.12em] text-amber/90">
    <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />{children}
  </p>
)

export const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
