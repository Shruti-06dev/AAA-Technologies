import { useEffect, useRef, useState } from 'react'
import { Menu, X, ChevronDown, MapPin, Phone, Mail } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo } from './ui'
import { goToTarget } from '../hooks/useTabSelect'
import { useView, viewHref } from '../hooks/useSentinelView'
import ThemeToggle from './ThemeToggle'
import { sentinelMenu, utilityBar, headerActions } from '../data/sentinelContent'

const sectionIds = ['home', 'infra', 'posture', 'services', 'process', 'cases', 'awards', 'leadership', 'investors', 'contact']
const itemCls = 'block px-6 py-2.5 text-[14.5px] font-medium text-[#60697b] transition-all duration-300 hover:bg-[#F4F3FB] hover:pl-7 hover:text-[#35268F]'

// An item is an inner page (a real /<page> URL) or a section of the landing page.
const hrefOf = (it) => (it.page ? viewHref(it.page) : `#${it.section}`)
const clickOf = (it, after) => (e) => {
  e.preventDefault()
  after?.()
  goToTarget(it)
}

export default function SentinelNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const [mobileGroup, setMobileGroup] = useState(null)
  const [active, setActive] = useState('home')
  const view = useView()
  const navRef = useRef(null)
  const closeTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    sectionIds.forEach((id) => { const el = document.getElementById(id); el && obs.observe(el) })
    return () => obs.disconnect()
  }, [view])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && (setMenu(null), setOpen(false))
    const onDown = (e) => navRef.current && !navRef.current.contains(e.target) && setMenu(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [])

  const hoverOpen = (k) => { clearTimeout(closeTimer.current); setMenu(k) }
  const hoverClose = () => { closeTimer.current = setTimeout(() => setMenu(null), 120) }
  const closeAll = () => { setMenu(null); setOpen(false) }
  const isActive = (m) => (view
    ? m.page === view || (m.prefix && view.startsWith(m.prefix)) || !!m.items?.some((i) => i.page === view)
    : m.items ? m.items.some((i) => i.section === active) || m.section === active : m.section === active)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-[var(--color-line)] bg-white/95 backdrop-blur-xl transition-all duration-300 ${scrolled ? 'shadow-sm' : ''}`}>
      <div className={`hidden overflow-hidden border-b border-[var(--color-line)] bg-[#f4f2ff] text-[12px] text-[#524f78] transition-all duration-300 md:block ${scrolled ? 'max-h-0 border-b-0' : 'max-h-10'}`}>
        <div className="mx-auto flex h-9 max-w-none items-center justify-between gap-6 px-[clamp(1.125rem,4.5vw,5.5rem)]">
          <a href={utilityBar.mapHref} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 hover:text-brand">
            <MapPin size={13} className="shrink-0" /> <span className="truncate">{utilityBar.address}</span>
          </a>
          <p className="flex shrink-0 items-center gap-5">
            <a href={utilityBar.phoneHref} className="flex items-center gap-1.5 hover:text-brand"><Phone size={12} /> {utilityBar.phone}</a>
            <a href={`mailto:${utilityBar.email}`} className="flex items-center gap-1.5 hover:text-brand"><Mail size={12} /> {utilityBar.email}</a>
          </p>
        </div>
      </div>

      <nav aria-label="Primary" ref={navRef} className="mx-auto flex h-[72px] max-w-none items-center justify-between gap-4 px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <a href="/" onClick={(e) => { e.preventDefault(); goToTarget({ section: 'home' }) }} aria-label="AAA Technologies home" className="shrink-0 rounded-md">
          <Logo className="h-10 w-auto" />
        </a>

        <ul className="ml-auto mr-5 hidden items-center xl:flex 2xl:mr-10">
          {sentinelMenu.map((m) => {
            const on = isActive(m), expanded = menu === m.key
            const base = `relative flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[13.5px] font-semibold transition-colors 2xl:px-3 2xl:text-[14.5px] ${on || expanded ? 'text-[#251b64]' : 'text-[#35268F] hover:text-[#251b64]'}`
            const bar = <span className={`absolute -bottom-0.5 left-2 right-2 h-0.5 origin-left bg-brand transition-transform 2xl:left-3 2xl:right-3 ${on ? 'scale-x-100' : 'scale-x-0'}`} />
            return (
              <li key={m.key} className="relative" onMouseEnter={() => m.items && hoverOpen(m.key)} onMouseLeave={() => m.items && hoverClose()}>
                {m.items ? (
                  <button type="button" aria-haspopup="true" aria-expanded={expanded} onClick={() => setMenu(expanded ? null : m.key)} className={base}>
                    {m.label} <ChevronDown size={15} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />{bar}
                  </button>
                ) : (
                  <a href={hrefOf(m)} onClick={clickOf(m, closeAll)} className={base}>{m.label}{bar}</a>
                )}
                {m.items && expanded && (
                  <div className="absolute left-0 top-full z-[60] w-[270px] rounded-xl border border-slate-100 border-t-4 border-t-[#35268F] bg-white py-3 shadow-[0_15px_35px_rgba(0,0,0,0.08)]">
                    {m.items.map((it) => <a key={it.label} href={hrefOf(it)} onClick={clickOf(it, closeAll)} className={itemCls}>{it.label}</a>)}
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2.5 xl:ml-0">
          <a href={viewHref(headerActions.primary.page)} onClick={clickOf(headerActions.primary, closeAll)} className="btn-primary shadow-none! hover:transform-none! hidden h-10 items-center whitespace-nowrap rounded-lg px-4 text-[12px] font-bold uppercase tracking-wide text-white md:inline-flex">{headerActions.primary.label}</a>
          {/* THEME TOGGLE temporarily hidden. Replace this comment with <ThemeToggle /> to show it again. */}
          <button className="p-2 text-ink xl:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-[var(--color-line)] bg-white xl:hidden">
            <ul className="space-y-1 px-5 py-4">
              {sentinelMenu.map((m) => (
                <li key={m.key}>
                  {m.items ? (
                    <>
                      <button type="button" aria-expanded={mobileGroup === m.key} onClick={() => setMobileGroup(mobileGroup === m.key ? null : m.key)} className="flex w-full items-center justify-between rounded-md px-3 py-3 text-base font-semibold text-[#35268F]">
                        {m.label} <ChevronDown size={18} className={`transition-transform ${mobileGroup === m.key ? 'rotate-180' : ''}`} />
                      </button>
                      {mobileGroup === m.key && (
                        <div className="ml-3 flex flex-col gap-1 border-l-2 border-[#35268F]/10 pb-2 pl-3">
                          {m.items.map((it) => <a key={it.label} href={hrefOf(it)} onClick={clickOf(it, closeAll)} className="rounded-md px-3 py-2.5 text-[15px] font-medium text-slate-600">{it.label}</a>)}
                        </div>
                      )}
                    </>
                  ) : (
                    <a href={hrefOf(m)} onClick={clickOf(m, closeAll)} className="block rounded-md px-3 py-3 text-base font-semibold text-[#35268F]">{m.label}</a>
                  )}
                </li>
              ))}
              <li className="pt-3">
                <a href={viewHref(headerActions.primary.page)} onClick={clickOf(headerActions.primary, closeAll)} className="btn-primary shadow-none! block rounded-md px-4 py-3 text-center font-semibold text-white">{headerActions.primary.label}</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
