import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { awards, awardCategories } from '../../data/content'
import { SectionHeading, Reveal } from '../common/ui'
import { ViewLink } from '../layout/PageShell'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

export default function AwardsHall() {
  const items = useMemo(() => awards.slice().reverse(), [])
  const n = items.length
  const [cur, setCur] = useState(n - 1)
  const [hold, setHold] = useState(false)
  const [tilt, setTilt] = useState({ tx: 0, ty: 0 })

  useEffect(() => {
    if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (!document.hidden) setCur((c) => (c + 1) % n)
    }, 5500)
    return () => clearInterval(id)
  }, [hold, n])

  const active = items[cur]
  const yearDigits = String(active.year).padStart(4, '0').split('')

  const onDeckMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setTilt({ tx: x * 16, ty: -y * 10 })
  }

  return (
    <section id="awards" className="relative overflow-hidden bg-[#fbfaff] py-16 lg:py-20">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading align="center" eyebrow="Recognition" title="Awards & achievements" sub="Recognition from industry bodies and government organisations." />

        <Reveal>
          <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} className={`hof mt-10 ${hold ? 'hold' : ''}`}>
            <div className="deck" role="group" aria-label="Awards" onPointerMove={onDeckMove} onPointerLeave={() => setTilt({ tx: 0, ty: 0 })}>
              <div className="tilt" style={{ '--tx': `${tilt.tx}deg`, '--ty': `${tilt.ty}deg` }}>
                {items.map((a, idx) => {
                  const offset = (idx - cur + n) % n
                  return (
                    <button key={a.title} type="button" className="dk" data-o={offset} tabIndex={idx === cur ? -1 : 0}
                      aria-label={`Show ${a.title}, ${a.year}`} onClick={() => setCur(idx)}>
                      <span className="pic"><img src={`/img/awards/${a.img}`} alt={a.title} loading="lazy" /></span>
                      <span className="plate"><b>{a.title}</b><i>{a.year}</i></span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="hof-copy">
              <p className="hof-eye">Hall of recognition</p>
              <div className="od-wrap" role="img" aria-label={`Year ${active.year}`}>
                {yearDigits.map((d, i) => (
                  <span key={i} className="od">
                    <span className="col" style={{ transform: `translateY(${-Number(d)}em)` }}>
                      {DIGITS.map((digit) => <i key={digit}>{digit}</i>)}
                    </span>
                  </span>
                ))}
              </div>
              <div key={active.title} className="hof-swap in">
                <span className="hof-cat">{awardCategories[active.img] || 'Recognition'}</span>
                <h3>{active.title}</h3>
                <p className="hof-d">{active.desc}</p>
              </div>
              <div key={`bar-${cur}`} className="hof-bar" aria-hidden="true"><i /></div>
              <div className="tl" style={{ '--p': `${cur * 25}%` }}>
                {items.map((a, idx) => (
                  <button key={a.title} type="button" onClick={() => setCur(idx)} aria-label={`${a.title}, ${a.year}`}
                    aria-current={idx === cur ? 'true' : undefined} className={idx === cur ? 'on' : idx < cur ? 'past' : ''}>
                    <span className="dot" /><b>{a.year}</b><span className="n">{a.title}</span>
                  </button>
                ))}
              </div>
              <div className="hof-nav">
                <button type="button" onClick={() => setCur((cur - 1 + n) % n)} aria-label="Previous award"><ChevronLeft size={16} /></button>
                <button type="button" onClick={() => setCur((cur + 1) % n)} aria-label="Next award"><ChevronRight size={16} /></button>
                <span>{String(cur + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <p className="mt-8 text-center"><ViewLink page="about/awards-achievements" className="btn-ghost inline-block rounded-md px-7 py-3 text-sm font-semibold">View All Awards & Achievements</ViewLink></p>
      </div>
    </section>
  )
}
