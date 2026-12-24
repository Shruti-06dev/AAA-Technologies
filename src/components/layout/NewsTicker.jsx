import { ArrowRight } from 'lucide-react'
import { ViewLink } from './PageShell'
import { latestUpdates } from '../../data/siteContent'

// Dark slim homepage news ticker directly beneath the fixed navbar (pauses on hover/focus).
// Uses the existing @keyframes marquee in index.css (auto-disabled under prefers-reduced-motion).
const tagTone = {
  New: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/25',
  Update: 'bg-indigo-400/15 text-indigo-200 ring-indigo-300/25',
  Report: 'bg-sky-400/15 text-sky-300 ring-sky-400/25',
  Focus: 'bg-amber-400/15 text-amber-200 ring-amber-400/25',
  Credential: 'bg-white/10 text-indigo-100 ring-white/20',
}

function UpdateItem({ item, hidden = false }) {
  const tone = tagTone[item.tag] || tagTone.Credential
  return (
    <li className="flex shrink-0 items-center gap-2.5" aria-hidden={hidden || undefined}>
      <span className={`rounded-full px-2.5 py-px font-mono text-[11px] font-semibold uppercase tracking-[.1em] ring-1 ring-inset ${tone}`}>
        {item.tag}
      </span>
      <ViewLink
        to={item.page}
        tabIndex={hidden ? -1 : undefined}
        className="group/item inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-medium text-indigo-100/85 transition-colors hover:text-white"
      >
        <span>
          {item.prefix}
          <strong className="font-semibold text-white">{item.highlight}</strong>
          {item.suffix}
        </span>
        <ArrowRight
          size={13}
          aria-hidden="true"
          className="shrink-0 -translate-x-1 text-emerald-300 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
        />
      </ViewLink>
      <span className="ml-3 h-1 w-1 rounded-full bg-indigo-300/40" aria-hidden="true" />
    </li>
  )
}

export default function NewsTicker() {
  return (
    <section
      aria-label="Latest updates"
      className="group relative mt-[72px] flex h-9 items-center overflow-hidden bg-[#1A1040] text-white md:mt-[108px]"
    >
      <div className="relative z-10 flex h-full shrink-0 items-center gap-2 border-r border-white/10 bg-[#1A1040] pl-[clamp(1.125rem,4.5vw,5.5rem)] pr-4 shadow-[12px_0_16px_-8px_#1A1040]">
        <i className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[.18em] text-white">
          Latest
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#1A1040] to-transparent"
          aria-hidden="true"
        />
        <ul className="flex w-max items-center gap-7 pl-6 animate-[marquee_42s_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          {latestUpdates.map((item) => (
            <UpdateItem key={item.highlight} item={item} />
          ))}
          {latestUpdates.map((item) => (
            <UpdateItem key={`dup-${item.highlight}`} item={item} hidden />
          ))}
        </ul>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#1A1040] to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
