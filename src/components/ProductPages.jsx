import { Check, ExternalLink, FileLock2, Fingerprint, Package } from 'lucide-react'
import { products } from '../data/products'
import { Page, ViewLink, wrap, HeroArt, CtaBand } from './PageShell'

// Flat cards and buttons, following the service cards on the main AAA Technologies homepage.
const icons = { FileLock2, Fingerprint }
const box = 'rounded-xl border border-[#EBE9F9] bg-white p-6'
const button = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-brand px-4 text-[12px] font-bold uppercase tracking-wide transition-colors duration-200'
const solid = `${button} bg-brand text-white hover:bg-brand2`
const heading = 'text-[1.125rem] font-bold text-ink'
const body = 'text-base leading-relaxed text-slate-600'

function ProductMark({ logo, icon }) {
  const Icon = icons[icon]
  return (
    <span className="grid h-13 w-20 shrink-0 place-items-center rounded-lg bg-[#f4f3fb] px-2 text-brand sm:w-28">
      {logo ? <img src={logo} alt="" className="max-h-8 max-w-full object-contain" /> : <Icon size={24} aria-hidden="true" />}
    </span>
  )
}

export const findProduct = (view) => products.find((p) => view === `products/${p.slug}`)

export function ProductDetail({ product }) {
  const { name, tag, summary, logo, icon, overview, featuresTitle, features, value, useCases, website, websiteLabel = 'Visit Official Website', service } = product
  return (
    <Page crumbs={[[name]]} title={name} lead={summary} art={<HeroArt icon={Package} kicker="Product" items={[['Name', name], ['Category', tag]]} />}>
      <section className="bg-white py-14"><div className={`${wrap} grid items-start gap-6 lg:grid-cols-[2fr_1fr]`}>
        <div className="grid gap-6">
          <article className={box}>
            <div className="mb-4 flex items-center gap-3.5">
              <ProductMark logo={logo} icon={icon} />
              <h2 className={heading}>About {name}</h2>
            </div>
            <p className={body}>{overview}</p>
          </article>
          <section className={box}>
            <h2 className={heading}>{featuresTitle}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {features.map((f) => <li key={f} className={`flex gap-2.5 ${body}`}><Check size={16} aria-hidden="true" className="mt-1 shrink-0 text-brand" />{f}</li>)}
            </ul>
          </section>
        </div>
        <aside className="grid gap-6">
          <div className={box}>
            <p className="eyebrow">{tag}</p>
            <div className="mt-4 grid gap-3">
              {website && <a href={website} target="_blank" rel="noopener noreferrer" className={solid}>
                {websiteLabel} <ExternalLink size={14} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
              </a>}
              {service && <ViewLink to={service} className={solid}>View DPDP Compliance</ViewLink>}
            </div>
          </div>
          <div className={box}>
            <h2 className={heading}>Business value</h2>
            <p className={`mt-3 ${body}`}>{value}</p>
          </div>
          <div className={box}>
            <h2 className={heading}>Use cases</h2>
            <ul className={`mt-3 list-disc space-y-2 pl-5 ${body}`}>
              {useCases.map((u) => <li key={u}>{u}</li>)}
            </ul>
          </div>
        </aside>
      </div></section>
      <CtaBand title={`Would you like to discuss ${name}?`} text="Talk to our team about your requirements." to="contact" label="Contact Us" />
    </Page>
  )
}
