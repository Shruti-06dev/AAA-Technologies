import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { company } from '../data/content'
import { scrollToId } from './ui'

export default function StickyCta({ route = '/' }) {
  const isSentinel = route === '/sentinel'
  const [scrolled, setScrolled] = useState(false)
  const [atContact, setAtContact] = useState(false)
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 700)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    const el = document.getElementById('contact')
    const io = el ? new IntersectionObserver(([e]) => setAtContact(e.isIntersecting)) : null
    io && io.observe(el)
    return () => { window.removeEventListener('scroll', onScroll); io && io.disconnect() }
  }, [route])

  const show = scrolled && !atContact && !closed
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ duration: 0.35 }}
          className={`fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-xl border px-4 py-3 backdrop-blur sm:bottom-5 ${isSentinel ? 'border-[var(--color-line)] bg-white/95 text-ink shadow-[0_18px_40px_-18px_rgba(30,22,100,.4)]' : 'border-white/10 bg-[#1a1040]/95 text-white shadow-2xl shadow-black/40'}`}>
          <p className="hidden text-sm font-medium sm:block">Ready to know where your security stands?</p>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            {isSentinel ? (
              <button onClick={() => scrollToId('contact')} className="btn-primary flex-1 rounded-md px-4 py-2 text-center text-sm font-semibold text-white sm:flex-none">Request assessment</button>
            ) : (
              <a href={`mailto:${company.email}?subject=Free%20Assessment%20Request`} className="flex-1 rounded-md bg-white px-4 py-2 text-center text-sm font-semibold text-[#35268F] transition hover:-translate-y-0.5 sm:flex-none">Request a Free Assessment</a>
            )}
            <button onClick={() => setClosed(true)} aria-label="Dismiss" className={`rounded-md p-2 ${isSentinel ? 'text-slate-500 hover:bg-tint' : 'text-indigo-200 hover:bg-white/10'}`}><X size={16} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
