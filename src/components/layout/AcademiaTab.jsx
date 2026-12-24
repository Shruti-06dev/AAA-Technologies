import { GraduationCap, ArrowUpRight } from 'lucide-react'

const URL_ACADEMIA = 'https://www.aaaacademia.com/'

// Floating link to AAA Academia on the right edge of the site. On desktop it's a slim tab that cycles smoothly
// through AAA's 3 logo colours and slides out into a card on hover or keyboard focus.
export default function AcademiaTab() {
  return (
    <a href={URL_ACADEMIA} target="_blank" rel="noopener noreferrer" aria-label="Explore AAA Academia (opens in a new tab)"
      className="group fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-stretch overflow-hidden rounded-l-xl border border-r-0 border-[var(--color-line)] bg-white shadow-sm transition-all duration-300 hover:-translate-x-0.5 focus-visible:-translate-x-0.5 md:flex">
      <span className="academia-cycle flex w-11 flex-col items-center justify-center gap-2 px-1 py-4 text-white sm:w-12">
        <GraduationCap size={20} aria-hidden="true" />
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[.2em] [writing-mode:vertical-rl] rotate-180 max-sm:hidden">Academia</span>
      </span>
      <span className="grid w-0 overflow-hidden whitespace-normal opacity-0 transition-all duration-300 group-hover:w-60 group-hover:opacity-100 group-focus-visible:w-60 group-focus-visible:opacity-100 max-lg:hidden">
        <span className="block w-60">
          <span className="flex h-[3px] w-full opacity-85" aria-hidden="true"><i className="flex-1 bg-[#b84a54]" /><i className="flex-1 bg-[#2d7f63]" /><i className="flex-1 bg-[#463b96]" /></span>
          <span className="block p-4">
            <b className="block text-[15px] text-ink">AAA Academia</b>
            <span className="mt-1 block text-[12.5px] leading-snug text-slate-600">Explore professional courses, skill development, and learning opportunities.</span>
            <span className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-bold text-brand">Explore AAA Academia <ArrowUpRight size={14} /></span>
          </span>
        </span>
      </span>
    </a>
  )
}
