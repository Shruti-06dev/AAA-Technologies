import { clients } from '../../data/content'

export default function LogoCarousel() {
  const loop = [...clients, ...clients]
  return (
    <section aria-label="Past and present empanelment" className="border-b border-[var(--color-line)] bg-white py-8">
      <p className="mb-5 text-center font-mono text-[11px] font-medium uppercase tracking-[.22em] text-slate-500">Past and Present Empanelment</p>
      <div className="group relative overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
        <div className="flex w-max items-center gap-12 group-hover:[animation-play-state:paused]" style={{ animation: 'marquee 45s linear infinite' }}>
          {loop.map((c, i) => <img key={i} src={`/img/clients/${c}.png`} alt={i < clients.length ? c.replace(/-/g, ' ') : ''} aria-hidden={i >= clients.length || undefined} loading="lazy" className="h-12 w-auto object-contain transition-transform duration-300 hover:scale-110" />)}
        </div>
      </div>
    </section>
  )
}
