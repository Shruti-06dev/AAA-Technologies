import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import { navLinks } from '../data/services'
import { scrollToId } from './ui'

// Several page sections belong to one top-level navigation item
const SECTION_TO_NAV = {
  home: 'home', infrastructure: 'infrastructure', stack: 'infrastructure', cybersecurity: 'cybersecurity',
  audit: 'audit', lab: 'audit', process: 'audit', solutions: 'solutions', industries: 'company', company: 'company', contact: 'contact',
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(SECTION_TO_NAV[e.target.id] || 'home')),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    Object.keys(SECTION_TO_NAV).forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (id) => (e) => { e.preventDefault(); setOpen(false); scrollToId(id) }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav aria-label="Primary" className={`mx-auto flex h-14 max-w-[1400px] items-center justify-between rounded-2xl border px-3 transition-all duration-500 sm:h-16 sm:px-4 ${scrolled || open ? 'border-line bg-obsidian/70 shadow-[0_20px_60px_-30px_rgba(0,0,0,.9)] backdrop-blur-xl' : 'border-transparent bg-transparent'}`}>
          <a href="#home" onClick={go('home')} aria-label="AAA Technologies, home" className="flex shrink-0 items-center rounded-lg bg-white px-2.5 py-1.5">
            <img src={logo} alt="AAA Technologies" className="h-7 w-auto sm:h-8" />
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id} className="relative">
                <a href={`#${l.id}`} onClick={go(l.id)} aria-current={active === l.id ? 'true' : undefined} className={`block px-3.5 py-2 text-[13.5px] font-medium transition-colors ${active === l.id ? 'text-white' : 'text-muted hover:text-white'}`}>
                  {l.label}
                  {active === l.id && <motion.span layoutId="nav-ind" className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#contact" onClick={go('contact')} className="hidden items-center gap-1.5 rounded-xl bg-cyan px-4 py-2 text-[13.5px] font-semibold text-obsidian transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(0,213,255,.7)] sm:inline-flex">Request an Audit <ArrowUpRight size={15} aria-hidden="true" /></a>
            <button onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-white lg:hidden">{open ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="techgrid fixed inset-0 z-40 flex flex-col bg-obsidian/95 px-6 pb-8 pt-28 backdrop-blur-xl lg:hidden">
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className={`flex items-baseline gap-4 border-b border-line py-4 font-display text-2xl font-medium ${active === l.id ? 'text-cyan' : 'text-white'}`}><span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>{l.label}</a>
                </motion.li>
              ))}
            </ul>
            <a href="#contact" onClick={go('contact')} className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-cyan px-5 py-4 text-base font-semibold text-obsidian">Request an Audit <ArrowUpRight size={18} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
