import { useState } from 'react'
import { Check, FileLock2, Fingerprint, Package, Play } from 'lucide-react'
import { products } from '../data/products'
import { Page, wrap, HeroArt, CtaBand, RelatedCards } from '../components/layout/PageShell'
import { Reveal } from '../components/common/ui'

// Clean editorial layout using the site's exact theme tokens (--color-line, tint, ink, brand, leaf).
const icons = { FileLock2, Fingerprint }
const heading = 'text-lg font-bold tracking-tight text-ink'
const body = 'text-[15px] leading-relaxed text-slate-600'
const sectionGap = 'border-t border-[var(--color-line)] pt-9 first:border-t-0 first:pt-0'

function ProductMark({ logo, icon }) {
  const Icon = icons[icon]
  return (
    <span className="grid h-12 w-20 shrink-0 place-items-center rounded-lg bg-tint px-2 text-brand sm:w-28">
      {logo ? <img src={logo} alt="" className="max-h-7 max-w-full object-contain" /> : <Icon size={22} aria-hidden="true" />}
    </span>
  )
}

const THUMB_STEPS = ['maxresdefault', 'sddefault', 'hqdefault']

// Shows only the cover image until clicked, so the YouTube player never slows down the page load.
function ProductVideo({ id, name }) {
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(0)
  const nextThumb = () => setStep((s) => (s + 1 < THUMB_STEPS.length ? s + 1 : s))
  return (
    <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl bg-[#0f0b24] ring-1 ring-[var(--color-line)] sm:rounded-2xl">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={`${name} video`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${name} video`} className="group absolute inset-0 block h-full w-full cursor-pointer border-0 p-0">
          <img
            src={`https://i.ytimg.com/vi/${id}/${THUMB_STEPS[step]}.jpg`}
            alt=""
            loading="lazy"
            onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120) nextThumb() }}
            onError={nextThumb}
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 grid place-items-center bg-black/15 transition-colors group-hover:bg-black/30">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-lg transition-transform group-hover:scale-110 sm:h-16 sm:w-16">
              <Play aria-hidden="true" fill="currentColor" className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}

// Shared bullet list used in the sidebar for Use cases and Who it's for.
function AsideChecklist({ title, items }) {
  if (!items?.length) return null
  return (
    <div className="mt-6 border-t border-[var(--color-line)] pt-6">
      <h2 className={heading}>{title}</h2>
      <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-slate-600">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

// Resolves a route slug (e.g. 'products/aquilax') to its matching product entry.
export const findProduct = (view) => products.find((p) => view === `products/${p.slug}`)

// Product detail page (/products/<slug>): overview, click-to-play video, workflow steps, features, and sidebar.
export function ProductDetail({ product }) {
  const { slug, videoId, name, tag, summary, heroStats, logo, icon, overview, howItWorks, featuresTitle, highlights, standards, standardsNote, deployment, value, useCases, whoItsFor, related: relatedSlugs } = product
  const bySlug = (s) => products.find((p) => p.slug === s)
  const related = (relatedSlugs?.length ? relatedSlugs.map(bySlug).filter(Boolean) : products.filter((p) => p.slug !== slug).slice(0, 3))
    .map((p) => ({ to: `products/${p.slug}`, kicker: p.tag, title: p.name, desc: p.summary }))
  const heroItems = heroStats?.length ? heroStats : [['Name', name], ['Category', tag]]

  return (
    <Page crumbs={[[name]]} title={name} lead={summary} art={<HeroArt icon={Package} kicker={tag} items={heroItems} />}>
      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[2fr_1fr] lg:gap-12`}>
          <div className="min-w-0 space-y-9">
            <Reveal as="article" className={sectionGap}>
              <div className="mb-4 flex items-center gap-3.5">
                <ProductMark logo={logo} icon={icon} />
                <h2 className={heading}>About {name}</h2>
              </div>
              <p className={body}>{overview}</p>
            </Reveal>

            {videoId && (
              <section className={sectionGap}>
                <h2 className={heading}>Watch the overview</h2>
                <ProductVideo key={videoId} id={videoId} name={name} />
              </section>
            )}

            {howItWorks?.length > 0 && (
              <section className={sectionGap}>
                <h2 className={heading}>How it works</h2>
                <ol className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {howItWorks.map((step, i) => (
                    <li key={step.title} className="border-t-2 border-brand/25 pt-3">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-brand">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-1.5 text-[15px] font-bold text-ink">{step.title}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">{step.desc}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section className={sectionGap}>
              <h2 className={heading}>{featuresTitle}</h2>
              <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item.name} className="flex gap-2.5 text-[14.5px] leading-relaxed text-slate-600">
                    <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
                    <span><strong className="font-semibold text-ink">{item.name}:</strong> {item.desc}</span>
                  </li>
                ))}
              </ul>
            </section>

            {standards?.length > 0 && (
              <section className={sectionGap}>
                <h2 className={heading}>Standards & integrations</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {standards.map((item) => (
                    <li key={item} className="rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-[12px] font-medium text-[#524f78]">
                      {item}
                    </li>
                  ))}
                </ul>
                {standardsNote && <p className="mt-3 text-[13px] leading-relaxed text-slate-500">{standardsNote}</p>}
              </section>
            )}
          </div>

          <Reveal as="aside" delay={0.08} className="min-w-0 rounded-2xl border border-[var(--color-line)] bg-[#fbfaff] p-5 sm:p-7 lg:sticky lg:top-24">
            <div>
              <h2 className={heading}>Business value</h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{value}</p>
            </div>

            <AsideChecklist title="Use cases" items={useCases} />
            <AsideChecklist title="Who it’s for" items={whoItsFor} />

            {deployment && (
              <div className="mt-6 border-t border-[var(--color-line)] pt-5 text-[13px] leading-relaxed text-slate-500">
                <span className="eyebrow block">Deployment</span>
                <span className="mt-1.5 block font-medium text-ink">{deployment}</span>
              </div>
            )}
          </Reveal>
        </div>
      </section>
      <RelatedCards eyebrow="Complementary solutions" title={`Works well alongside ${name}`} items={related} />
      <CtaBand title={`Would you like to discuss ${name}?`} text="Talk to our team about your requirements." to="contact" label="Contact Us" />
    </Page>
  )
}
