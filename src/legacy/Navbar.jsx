import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight, Phone, Mail } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, sentinelNavLinks, company } from '../data/content'
import { Logo, scrollToId, navigateTo } from '../components/common/ui'

const homeIds = ['home', 'services', 'visibility', 'process', 'report', 'journey', 'industries', 'awards', 'leadership', 'contact']
const sentinelIds = ['home', 'infra', 'posture', 'services', 'process', 'cases', 'leadership', 'contact']

export default function Navbar({ route = '/' }) {
  const isSentinel = route === '/sentinel'
  const links = isSentinel ? sentinelNavLinks : navLinks
  const sectionIds = isSentinel ? sentinelIds : homeIds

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
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sectionIds.forEach((id) => { const el = document.getElementById(id); el && obs.observe(el) })
    return () => obs.disconnect()
  }, [sectionIds])

  const go = (id) => (e) => { e.preventDefault(); setOpen(false); scrollToId(id) }
  const goRoute = (target) => (e) => { e.preventDefault(); setOpen(false); navigateTo(target) }
  const dark = !isSentinel && !scrolled && !open

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${dark ? 'bg-transparent' : 'bg-white/95 backdrop-blur-xl border-b border-[var(--color-line)] shadow-sm'}`}>
      <div className={`hidden overflow-hidden text-[12px] transition-all duration-300 md:block ${isSentinel ? 'border-b border-[var(--color-line)] bg-[#f4f2ff] text-[#524f78]' : 'bg-[#0a0722] text-indigo-100/70'} ${scrolled ? 'max-h-0 border-b-0' : 'max-h-10'}`}>
        <div className="mx-auto flex h-9 max-w-none items-center justify-between px-[clamp(1.125rem,4.5vw,5.5rem)]">
          <p className="flex items-center gap-2"><i className={`h-1.5 w-1.5 rounded-full ${isSentinel ? 'bg-leaf' : 'bg-emerald-400'}`} /> CERT-In Empanelled · ISO 27001:2022 · NSE &amp; BSE Listed</p>
          <p className="flex items-center gap-5">
            <a href={company.phoneHref} className={`flex items-center gap-1.5 ${isSentinel ? 'hover:text-brand' : 'hover:text-white'}`}><Phone size={12} /> {company.phone}</a>
            <a href={`mailto:${company.email}`} className={`flex items-center gap-1.5 ${isSentinel ? 'hover:text-brand' : 'hover:text-white'}`}><Mail size={12} /> {company.email}</a>
          </p>
        </div>
      </div>

      <nav aria-label="Primary" className="mx-auto flex h-[72px] max-w-none items-center justify-between px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <a href="#home" onClick={go('home')} aria-label="AAA Technologies home" className={`rounded-md transition-all ${dark ? 'bg-white px-2.5 py-1' : ''}`}>
          <Logo className="h-10 w-auto" />
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={go(l.id)} aria-current={active === l.id ? 'page' : undefined}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${dark ? (active === l.id ? 'text-white' : 'text-indigo-100/70 hover:text-white') : (active === l.id ? 'text-ink' : 'text-slate-600 hover:text-ink')}`}>
                {l.label}
                <span className={`absolute left-3 right-3 -bottom-0.5 h-0.5 origin-left transition-transform ${dark ? 'bg-emerald-400' : 'bg-brand'} ${active === l.id ? 'scale-x-100' : 'scale-x-0'}`} />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a href={isSentinel ? '/' : '/sentinel'} onClick={goRoute(isSentinel ? '/' : '/sentinel')}
            className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${dark ? 'text-indigo-100 hover:text-white' : 'text-brand hover:text-ink'}`}>
            {isSentinel ? 'Main site' : 'Live console'}
          </a>
          <a href="#contact" onClick={go('contact')} className={`rounded-md border px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 ${dark ? 'border-white/30 text-white hover:bg-white/10' : 'border-brand/30 text-brand hover:bg-brand/5'}`}>Contact Us</a>
          <a href={isSentinel ? '#contact' : `mailto:${company.email}?subject=Security%20Assessment%20Request`} onClick={isSentinel ? go('contact') : undefined}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 ${dark ? 'bg-white text-[#35268F] hover:shadow-lg hover:shadow-black/30' : 'btn-primary text-white'}`}>
            Request an Assessment <ArrowRight size={15} />
          </a>
        </div>

        <button className={`lg:hidden p-2 ${dark ? 'text-white' : 'text-ink'}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden border-t border-[var(--color-line)] bg-white">
            <ul className="px-5 py-4 space-y-1">
              {links.map((l) => (
                <li key={l.id}><a href={`#${l.id}`} onClick={go(l.id)} className={`block rounded-md px-3 py-3 text-base font-medium ${active === l.id ? 'bg-brand/5 text-ink' : 'text-slate-600'}`}>{l.label}</a></li>
              ))}
              <li>
                <a href={isSentinel ? '/' : '/sentinel'} onClick={goRoute(isSentinel ? '/' : '/sentinel')} className="block rounded-md px-3 py-3 text-base font-semibold text-brand">
                  {isSentinel ? '← Main site' : 'Live console →'}
                </a>
              </li>
              <li className="pt-2 grid gap-2">
                <a href="#contact" onClick={go('contact')} className="btn-ghost rounded-md px-4 py-3 text-center font-semibold">Contact Us</a>
                <a href={isSentinel ? '#contact' : `mailto:${company.email}?subject=Security%20Assessment%20Request`} onClick={isSentinel ? go('contact') : undefined} className="btn-primary rounded-md px-4 py-3 text-center font-semibold text-white">Request an Assessment</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
