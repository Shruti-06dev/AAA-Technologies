import { Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../data/content'
import { sentinelServices as services } from '../data/sentinelContent'
import { SectionHeading, Reveal } from './ui'
import { useEnquiryForm } from '../hooks/useEnquiryForm'

const empty = { fullName: '', organization: '', email: '', phone: '', service: 'Not sure yet', requirements: '' }
// 'Not sure yet' is shown to visitors; the API receives 'Other' (same as before).
const toPayload = (f) => ({ ...f, service: f.service === 'Not sure yet' ? 'Other' : f.service })

export default function ContactForm() {
  const { errors, status, busy, trap, setTrap, field: bind, errorId, submit: onSubmit } = useEnquiryForm(empty, { prefix: 'cf', toPayload, serviceOptions: ['Not sure yet', ...services.map((s) => s.title)] })

  const infoItems = [
    { icon: Phone, label: 'Phone', value: company.phone, href: company.phoneHref },
    { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: MapPin, label: 'Office', value: company.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('AAA Technologies Solaris 1 Saki Vihar Road Andheri East Mumbai')}`, external: true },
  ]

  const inputCls = 'w-full rounded-xl border border-[var(--color-line)] bg-white px-3.5 py-3 text-sm text-ink transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15'

  return (
    <section id="contact" className="bg-gradient-to-br from-[#f3f1ff] to-[#e8f5ef] py-16 lg:py-20">
      <div className="mx-auto grid max-w-none items-start gap-10 px-[clamp(1.125rem,4.5vw,5.5rem)] lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Ready to know where your security stands?" sub="Our CERT-In empanelled team tailors every engagement to your industry and the regulators you report to." />
          <Reveal>
            <ul className="glass mt-7 divide-y divide-[var(--color-line)] overflow-hidden rounded-2xl">
              {infoItems.map((it) => {
                const IconComp = it.icon
                return (
                  <li key={it.label}>
                    <a href={it.href} target={it.external ? '_blank' : undefined} rel={it.external ? 'noreferrer' : undefined} className="flex items-start gap-3.5 px-5 py-4 transition-colors hover:bg-tint/50">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><IconComp size={17} /></span>
                      <span className="min-w-0 text-sm text-ink">
                        <small className="block font-mono text-[11px] uppercase tracking-[.2em] text-slate-400">{it.label}</small>
                        <span className="mt-0.5 block leading-relaxed">{it.value}</span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <form onSubmit={onSubmit} noValidate className="glass rounded-2xl p-6 sm:p-8">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="cf-fullName" className="mb-1.5 block text-[13px] font-semibold text-slate-600">Full name</label>
                <input {...bind('fullName')} className={inputCls} autoComplete="name" />
                <span id={errorId('fullName')} role="alert" className="mt-1 block min-h-[16px] text-xs text-rose-600">{errors.fullName}</span>
              </div>
              <div>
                <label htmlFor="cf-organization" className="mb-1.5 block text-[13px] font-semibold text-slate-600">Organisation</label>
                <input {...bind('organization')} className={inputCls} autoComplete="organization" />
                <span id={errorId('organization')} role="alert" className="mt-1 block min-h-[16px] text-xs text-rose-600">{errors.organization}</span>
              </div>
              <div>
                <label htmlFor="cf-email" className="mb-1.5 block text-[13px] font-semibold text-slate-600">Work email</label>
                <input {...bind('email')} type="email" className={inputCls} autoComplete="email" />
                <span id={errorId('email')} role="alert" className="mt-1 block min-h-[16px] text-xs text-rose-600">{errors.email}</span>
              </div>
              <div>
                <label htmlFor="cf-phone" className="mb-1.5 block text-[13px] font-semibold text-slate-600">Phone</label>
                <input {...bind('phone')} type="tel" inputMode="numeric" maxLength={10} className={inputCls} autoComplete="tel" />
                <span id={errorId('phone')} role="alert" className="mt-1 block min-h-[16px] text-xs text-rose-600">{errors.phone}</span>
              </div>
              <div>
                <label htmlFor="cf-service" className="mb-1.5 block text-[13px] font-semibold text-slate-600">Service of interest</label>
                <select className={inputCls} {...bind('service')}>
                  <option>Not sure yet</option>
                  {services.map((s) => <option key={s.id}>{s.title}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="cf-requirements" className="mb-1.5 block text-[13px] font-semibold text-slate-600">How can we help?</label>
                <textarea className={`${inputCls} min-h-[110px] resize-y`} {...bind('requirements')} />
                <span id={errorId('requirements')} role="alert" className="mt-1 block min-h-[16px] text-xs text-rose-600">{errors.requirements}</span>
              </div>
            </div>

            <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" value={trap} onChange={(e) => setTrap(e.target.value)} />
            <button type="submit" disabled={busy} aria-busy={busy} className="btn-primary mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold text-white disabled:opacity-60">{busy && <Loader2 size={16} className="animate-spin" />}{busy ? 'Sending…' : 'Send enquiry'}</button>
            {status && (
              <div role="status" className={`mt-4 rounded-xl border p-4 text-sm ${status.ok ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-900' : 'border-rose-500/30 bg-rose-500/10 text-rose-900'}`}>{status.message}</div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
