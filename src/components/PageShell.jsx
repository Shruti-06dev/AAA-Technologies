import { useEffect } from 'react'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { openView, viewHref } from '../hooks/useSentinelView'

export const wrap = 'mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]'
export const card = 'rounded-2xl border border-[var(--color-line)] bg-white p-6'

// A real link to /<to>. Plain clicks navigate in-app; ctrl/middle-click open it normally.
export function ViewLink({ to, query, className, children, ...rest }) {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    openView(to, query)
  }
  return <a href={viewHref(to, query)} onClick={onClick} className={className} {...rest}>{children}</a>
}

// Shared frame for every inner page: breadcrumb, title, lead, body, and a way back.
export function Page({ crumbs = [], title, lead, art, children }) {
  useEffect(() => {
    const prev = document.title
    document.title = `${title} — AAA Technologies`
    return () => { document.title = prev }
  }, [title])
  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--color-line)] bg-[#f4f2ff] pb-12 pt-36 lg:pt-40">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
        <div className={`relative ${wrap} ${art ? 'grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]' : ''}`}>
          <div>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#524f78]">
            <a href="/" onClick={(e) => { e.preventDefault(); openView(null) }} className="hover:text-brand">Home</a>
            {crumbs.map(([label, to]) => (
              <span key={label} className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden="true" />
                {to ? <ViewLink to={to} className="hover:text-brand">{label}</ViewLink> : <span aria-current="page" className="text-ink">{label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">{title}</h1>
          {lead && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{lead}</p>}
          </div>
          {art}
        </div>
      </section>
      {children}
      <section className="bg-white pb-16">
        <div className={wrap}>
          <a href="/" onClick={(e) => { e.preventDefault(); openView(null) }} className="btn-ghost inline-block rounded-lg bg-white px-5 py-3 text-sm font-bold">← Back to AAA Sentinel</a>
        </div>
      </section>
    </>
  )
}

// Decorative hero illustration in the Sentinel style: a stack of floating, tilted glass cards.
// `items` are [label, value] pairs taken from the page's own content; `icon` is a lucide component.
export function HeroArt({ icon: Icon, kicker, items = [] }) {
  return (
    <div className="relative isolate hidden h-[230px] lg:block" aria-hidden="true">
      <div className="absolute right-2 top-0 w-[88%] -rotate-3 rounded-2xl border border-[var(--color-line)] bg-white/70 p-5 shadow-[0_24px_50px_-28px_rgba(53,38,143,.55)] backdrop-blur floaty z-0">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white"><Icon size={22} /></span>
          <span className="font-mono text-[10.5px] uppercase tracking-[.18em] text-brand">{kicker}</span>
        </div>
        <ul className="mt-4 space-y-2">
          {items.slice(0, 4).map(([k, v], n) => (
            <li key={n} className="flex items-center justify-between gap-4 border-t border-[var(--color-line)] pt-2 text-[13px]"><span className="text-slate-500">{k}</span><b className="text-right text-ink">{v}</b></li>
          ))}
        </ul>
      </div>
      <div className="absolute -bottom-2 left-4 -z-10 h-24 w-[70%] rotate-2 rounded-2xl border border-[var(--color-line)] bg-[#e9e5ff]/70" />
      <i className="absolute -top-3 left-10 h-3 w-3 rounded-full bg-[#e2262b] pulse-dot" /><i className="absolute bottom-6 right-0 h-3 w-3 rounded-full bg-[#008253] pulse-dot" />
    </div>
  )
}

// Dark call-to-action band that finishes a page.
export function CtaBand({ title, text, to, query, label, secondary }) {
  return (
    <section className="bg-white pb-14"><div className={wrap}>
      <div className="relative overflow-hidden rounded-3xl bg-[#1A1040] p-8 text-white sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#4a3bc0]/40 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl"><h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>{text && <p className="mt-2 text-indigo-100/75">{text}</p>}</div>
          <div className="flex flex-wrap gap-3">
            <ViewLink to={to} query={query} className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#35268F] transition-transform hover:-translate-y-0.5">{label} <ArrowRight size={16} /></ViewLink>
            {secondary && <ViewLink to={secondary[0]} className="rounded-lg border border-white/35 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">{secondary[1]}</ViewLink>}
          </div>
        </div>
      </div>
    </div></section>
  )
}

// Grid of links to related pages. items: [{ to, title, desc, kicker }]
export function RelatedCards({ eyebrow = 'Related', title, items }) {
  return (
    <section className="bg-[#fbfaff] py-14"><div className={wrap}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">{title}</h2>
      <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.to}><ViewLink to={it.to} className="depth-card group flex h-full flex-col gap-2 rounded-2xl border border-[var(--color-line)] bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40">
            {it.kicker && <span className="font-mono text-[10.5px] uppercase tracking-[.18em] text-brand">{it.kicker}</span>}
            <b className="text-lg text-ink">{it.title}</b>
            {it.desc && <span className="text-[14px] leading-relaxed text-slate-600">{it.desc}</span>}
            <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-bold text-brand">Open <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
          </ViewLink></li>
        ))}
      </ul>
    </div></section>
  )
}
