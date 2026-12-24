import { Check, FileLock2, Fingerprint, Package } from 'lucide-react'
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

export const findProduct = (view) => products.find((p) => view === `products/${p.slug}`)

export function ProductDetail({ product }) {
  const { slug, name, tag, summary, heroStats, logo, icon, overview, howItWorks, featuresTitle, highlights, standards, standardsNote, deployment, value, useCases, whoItsFor, related: relatedSlugs } = product
  const bySlug = (s) => products.find((p) => p.slug === s)
  const related = (relatedSlugs?.length ? relatedSlugs.map(bySlug).filter(Boolean) : products.filter((p) => p.slug !== slug).slice(0, 3))
    .map((p) => ({ to: `products/${p.slug}`, kicker: p.tag, title: p.name, desc: p.summary }))
  const heroItems = heroStats?.length ? heroStats : [['Name', name], ['Category', tag]]

  return (
    <Page crumbs={[[name]]} title={name} lead={summary} art={<HeroArt icon={Package} kicker={tag} items={heroItems} />}>
      <section className="bg-white py-14 lg:py-16">
        <div className={`${wrap} grid items-start gap-12 lg:grid-cols-[2fr_1fr]`}>
          <Reveal className="space-y-9">
            <article className={sectionGap}>
              <div className="mb-4 flex items-center gap-3.5">
                <ProductMark logo={logo} icon={icon} />
                <h2 className={heading}>About {name}</h2>
              </div>
              <p className={body}>{overview}</p>
            </article>

            {howItWorks?.length > 0 && (
              <section className={sectionGap}>
                <h2 className={heading}>How it works</h2>
                <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
          </Reveal>

          <Reveal as="aside" delay={0.08} className="rounded-2xl border border-[var(--color-line)] bg-[#fbfaff] p-7 lg:sticky lg:top-24">
            <div>
              <h2 className={heading}>Business value</h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">{value}</p>
            </div>

            <div className="mt-6 border-t border-[var(--color-line)] pt-6">
              <h2 className={heading}>Use cases</h2>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-slate-600">
                {useCases.map((u) => (
                  <li key={u} className="flex items-start gap-2">
                    <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
                    {u}
                  </li>
                ))}
              </ul>
            </div>

            {whoItsFor?.length > 0 && (
              <div className="mt-6 border-t border-[var(--color-line)] pt-6">
                <h2 className={heading}>Who it’s for</h2>
                <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-slate-600">
                  {whoItsFor.map((role) => (
                    <li key={role} className="flex items-start gap-2">
                      <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-leaf" />
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            )}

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
