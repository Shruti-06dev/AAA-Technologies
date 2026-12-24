import { credentials } from '../../data/content'
import { Icon, Reveal } from '../common/ui'

export default function TrustStrip({ items = credentials }) {
  return (
    <section aria-label="Certifications and credentials" className="border-b border-[var(--color-line)] bg-white py-7">
      <Reveal className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((c) => (
            <li key={c.label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand"><Icon name={c.icon} size={19} /></span>
              <span className="min-w-0"><span className="block text-[13px] font-semibold leading-tight text-ink">{c.label}</span><span className="block text-[11.5px] leading-tight text-slate-500">{c.sub}</span></span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
