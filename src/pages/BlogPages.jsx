import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ClipboardCheck, Lock, Network, Search, Server, ShieldAlert, ShieldCheck, X } from 'lucide-react'
import { blogs, blogCategories, findBlog, getRelatedBlogs } from '../data/blogs'
import { Page, ViewLink, wrap, HeroArt, CtaBand, RelatedCards } from '../components/layout/PageShell'

export { findBlog }

const heading = 'text-lg font-bold tracking-tight text-ink'
const body = 'text-[15px] leading-relaxed text-slate-600'

const catIcon = {
  'DPDP Compliance': Lock,
  'Cyber Security Audit': ShieldAlert,
  'IT Governance': Network,
  'IT Systems Audit': Server,
  'IT Assurance & Compliance': ClipboardCheck,
  'IT Security Audit': ShieldCheck,
}

export function BlogIndex() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('newest')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = blogs.filter((b) => {
      const okCat = category === 'All' || b.category === category
      const okQ = !q || b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)
      return okCat && okQ
    })
    if (sort === 'oldest') return [...list].reverse()
    if (sort === 'az') return [...list].sort((a, b) => a.title.localeCompare(b.title))
    return list
  }, [category, query, sort])

  const resetFilters = () => {
    setCategory('All')
    setQuery('')
    setSort('newest')
  }

  return (
    <Page
      crumbs={[['Blog']]}
      title="Blog"
      lead="Briefings on Cyber Security Audits, DPDP Act 2023, IT Governance, and Systems Assurance."
      art={
        <HeroArt
          icon={BookOpen}
          kicker="Briefings"
          items={[
            ['Articles', String(blogs.length)],
            ['Topics', String(blogCategories.length - 1)],
          ]}
        />
      }
    >
      <section className="bg-white py-14">
        <div className={wrap}>
          <div className="border-b border-[var(--color-line)]">
            <div className="flex flex-col gap-4 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <label className="sr-only" htmlFor="blog-search">Search topics or articles</label>
                <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="blog-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search topics or articles..."
                  className="w-full border-b border-[var(--color-line)] bg-transparent py-2 pl-6 pr-7 text-[14px] text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-brand"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-ink"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4">
                <span className="text-[13px] font-medium text-slate-400">
                  {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
                </span>
                <label className="flex items-center gap-2 text-[13px] text-slate-500">
                  <span>Sort by:</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="cursor-pointer bg-white py-1 pr-1 text-[13.5px] font-semibold text-ink outline-none focus:text-brand"
                  >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="az">Title A–Z</option>
                  </select>
                </label>
              </div>
            </div>

            <div role="tablist" aria-label="Filter articles by category" className="-mb-px flex gap-6 overflow-x-auto">
              {blogCategories.map((c) => {
                const on = c === category
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setCategory(c)}
                    className={`shrink-0 cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                      on
                        ? 'border-brand font-semibold text-ink'
                        : 'border-transparent text-slate-500 hover:text-ink'
                    }`}
                  >
                    {c}
                  </button>
                )
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className={body}>No articles match your current filter.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-ghost mt-4 rounded-lg bg-white px-5 py-2.5 text-sm font-bold"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--color-line)]">
              {filtered.map((post) => {
                const Icon = catIcon[post.category] || ShieldCheck
                return (
                  <article key={post.slug}>
                    <ViewLink
                      to={`blog/${post.slug}`}
                      className="group flex flex-col gap-3 py-8 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-10"
                    >
                      <div className="max-w-3xl">
                        <span className="eyebrow inline-flex items-center gap-1.5">
                          <Icon size={13} aria-hidden="true" />
                          {post.category}
                        </span>
                        <h2 className="mt-2 text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-brand">
                          {post.title}
                        </h2>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{post.excerpt}</p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-brand">
                        Read Article <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </ViewLink>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title="Need an IT or Cyber Security Audit?"
        text="Talk to our CERT-In empanelled team about your audit, governance or compliance needs."
        to="contact"
        label="Contact Us"
      />
    </Page>
  )
}

export function BlogDetail({ post }) {
  const related = getRelatedBlogs(post).map((p) => ({
    to: `blog/${p.slug}`,
    kicker: p.category,
    title: p.title,
    desc: p.excerpt,
  }))

  return (
    <Page
      crumbs={[['Blog', 'blog'], [post.category]]}
      title={post.title}
      lead={post.excerpt}
      art={
        <HeroArt
          icon={BookOpen}
          kicker={post.category}
          items={[
            ['Focus areas', String(post.focusAreas.length)],
            ['Service', post.relatedService.label],
          ]}
        />
      }
    >
      <section className="bg-white py-14 lg:py-16">
        <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[2fr_1fr]`}>
          <article className="space-y-8">
            <div className="aspect-[21/9] max-h-[250px] w-full overflow-hidden rounded-2xl border border-[var(--color-line)] bg-tint">
              <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
            </div>

            <div className="space-y-4">
              {post.body.map((paragraph, i) => (
                <p key={i} className={body}>{paragraph}</p>
              ))}
            </div>

            <div className="border-t border-[var(--color-line)] pt-8">
              <h2 className={heading}>Key Focus Areas</h2>
              <ul className="mt-4 space-y-3 border-l-2 border-brand/25 pl-5">
                {post.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-slate-600">
                    <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <aside className="rounded-2xl border border-[var(--color-line)] bg-[#fbfaff] p-7 lg:sticky lg:top-24">
            <div>
              <span className="eyebrow block">Topic</span>
              <p className="mt-1.5 text-[15px] font-bold text-ink">{post.category}</p>
            </div>

            {post.deliverables?.length > 0 && (
              <div className="mt-6 border-t border-[var(--color-line)] pt-6">
                <span className="eyebrow block">Typical deliverables</span>
                <ul className="mt-3 space-y-2 text-[14px] text-slate-600">
                  {post.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 border-t border-[var(--color-line)] pt-6">
              <span className="eyebrow block">Related service</span>
              <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">
                Explore how AAA Technologies delivers {post.relatedService.label.toLowerCase()}.
              </p>
              <ViewLink
                to={post.relatedService.to}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
              >
                {post.relatedService.label} <ArrowRight size={14} aria-hidden="true" />
              </ViewLink>
            </div>

            <div className="mt-6 border-t border-[var(--color-line)] pt-6">
              <ViewLink
                to="blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#524f78] transition-colors hover:text-brand"
              >
                <ArrowLeft size={15} aria-hidden="true" /> Back to Blog
              </ViewLink>
            </div>
          </aside>
        </div>
      </section>

      <RelatedCards eyebrow="More briefings" title="Read more from AAA Technologies" items={related} />
      <CtaBand
        title="Need an IT or Cyber Security Audit?"
        text="Talk to our CERT-In empanelled team about your requirements."
        to="contact"
        label="Contact Us"
        secondary={['blog', 'All briefings']}
      />
    </Page>
  )
}
