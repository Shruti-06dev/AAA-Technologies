import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { services, company } from '../data/content'
import { Icon, SectionHeading, Tilt } from '../components/common/ui'

function Panel({ s, i, active }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.45'] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1])
  const x = useTransform(scrollYProgress, [0, 1], [48, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1])
  return (
    <Tilt max={3}>
    <motion.article ref={ref} id={`svc-${s.id}`} style={{ opacity, x, scale }}
      className={`depth-card relative scroll-mt-28 overflow-hidden rounded-xl border bg-white p-6 transition-colors duration-300 sm:p-7 ${active ? 'border-brand/40 shadow-[0_18px_50px_-30px_rgba(53,38,143,.5)]' : 'border-[var(--color-line)]'}`}>
      <span className={`absolute inset-y-0 left-0 w-1 origin-top bg-brand transition-transform duration-500 ${active ? 'scale-y-100' : 'scale-y-0'}`} aria-hidden="true" />
      <span className="absolute right-5 top-3 font-mono text-5xl font-bold text-brand/[.07]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
      <div className="flex items-start gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${active ? 'bg-brand text-white' : 'bg-brand/10 text-brand'}`}><Icon name={s.icon} size={22} /></span>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
          <p className="mt-1.5 max-w-xl text-[14.5px] leading-relaxed text-slate-600">{s.desc}</p>
        </div>
      </div>
      <div className="mt-5 border-t border-[var(--color-line)] pt-4">
        <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[.2em] text-slate-500">Audit areas</p>
        <ul className="flex flex-wrap gap-2">
          {s.areas.map((a, k) => (
            <motion.li key={a} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + k * 0.05 }} className="flex items-center gap-1.5 rounded-full bg-tint px-3 py-1 text-[12.5px] font-medium text-ink"><Check size={13} className="text-leaf" />{a}</motion.li>
          ))}
        </ul>
      </div>
    </motion.article>
    </Tilt>
  )
}

export default function WhatWeDo() {
  const wrap = useRef(null)
  const [active, setActive] = useState(services[0].id)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start 0.6', 'end 0.6'] })
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => {
    const els = services.map((s) => document.getElementById(`svc-${s.id}`)).filter(Boolean)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('svc-', ''))), { rootMargin: '-35% 0px -55% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])

  const go = (id) => document.getElementById(`svc-${id}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })

  return (
    <section id="services" className="relative overflow-x-clip bg-tint/60 py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="What We Do" title={<>Cyber Security and IT Audit <span className="text-grad">Services We Offer</span></>} sub="From checking for vulnerabilities to building full governance frameworks, we cover every layer of IT security and assurance." />
        <div ref={wrap} className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[.2em] text-slate-500">Our services</p>
              <div className="relative pl-5">
                <span className="absolute bottom-1 left-0 top-1 w-px bg-[var(--color-line)]" aria-hidden="true" />
                <motion.span className="absolute left-0 top-1 w-px origin-top bg-brand" style={{ scaleY: prog, bottom: '0.25rem' }} aria-hidden="true" />
                <ul className="space-y-1">
                  {services.map((s, i) => (
                    <li key={s.id}>
                      <button onClick={() => go(s.id)} aria-current={active === s.id ? 'true' : undefined}
                        className={`group flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium transition-all duration-300 ${active === s.id ? 'bg-white text-brand shadow-sm ring-1 ring-brand/20' : 'text-slate-600 hover:bg-white/70 hover:text-ink'}`}>
                        <span className={`font-mono text-[11px] ${active === s.id ? 'text-brand' : 'text-slate-400'}`}>{String(i + 1).padStart(2, '0')}</span>
                        <span className="flex-1">{s.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <a href={`mailto:${company.email}?subject=Service%20Enquiry`} className="mt-5 flex items-center gap-2 rounded-md bg-gradient-to-br from-[#1a1040] to-[#35268F] px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"><MessageCircle size={16} /> Not sure where to start? <ArrowUpRight size={15} className="ml-auto" /></a>
            </div>
          </aside>
          <div className="space-y-5">
            {services.map((s, i) => <Panel key={s.id} s={s} i={i} active={active === s.id} />)}
            <a href={`mailto:${company.email}?subject=Service%20Enquiry`} className="flex items-center justify-center gap-2 rounded-md border border-brand/30 bg-white px-5 py-3 text-sm font-semibold text-brand lg:hidden"><MessageCircle size={16} /> Not sure where to start? Talk to our team</a>
          </div>
        </div>
      </div>
    </section>
  )
}
