import { useState } from 'react'
import { AlertCircle, Check, Phone, Mail, MapPin, Loader2, ScanSearch, FileSearch, Crosshair, ClipboardCheck, Sparkles, Briefcase, Users, CalendarCheck, ShieldCheck, Layers, Cpu, Award, ArrowUpRight } from 'lucide-react'
import p2 from '../data/servicesData.json'
import leaders from '../data/leaders.json'
import { company } from '../data/content'
import {
  sentinelServices, serviceSlugs, serviceDetails, expertise, aiHeading, aiSteps, aiServices,
  engagementModels, engagementCompare, engagementStart,
} from '../data/siteContent'
import { useEnquiryForm } from '../hooks/useEnquiryForm'
import { LIMITS, MIN_REQUIREMENTS } from '../lib/enquiry'
import { Page, ViewLink, wrap, card, HeroArt, CtaBand, RelatedCards } from '../components/layout/PageShell'
import { SectionHeading, Reveal } from '../components/common/ui'
import { PracticePanel } from '../components/sections/ExpertiseTabs'
import { CompareTable } from '../components/sections/EngagementModels'
import { LeaderCards } from '../components/sections/LeadershipReel'
import Industries from '../components/sections/Industries'

const Ticks = ({ items }) => (
  <ul className="space-y-2">
    {items.map((x) => <li key={x} className="flex items-start gap-2 text-[14.5px] text-ink"><Check size={16} className="mt-0.5 shrink-0 text-leaf" /> {x}</li>)}
  </ul>
)
const Cta = ({ to, query, children, ghost }) => (
  <ViewLink to={to} query={query} className={`rounded-lg px-5 py-3 text-sm font-bold ${ghost ? 'btn-ghost bg-white' : 'btn-primary text-white'}`}>{children}</ViewLink>
)
// Items in the extracted lists are either plain strings or { t, d } / { title, desc } objects.
const norm = (it) => (typeof it === 'string' ? { title: it } : { title: it.t || it.title || it.name || it.label, desc: it.d || it.desc || it.description })

const practiceIcon = { vapt: ScanSearch, forensic: FileSearch, red: Crosshair, grc: ClipboardCheck }
const aiIcons = [Cpu, FileSearch, ClipboardCheck, Sparkles]
const modelIcon = [Briefcase, Users, CalendarCheck]
// Which service pages each practice draws on (the GRC practice itself names these services).
const practiceServices = { vapt: ['it-security-audit', 'cyber-security-audit'], forensic: ['it-assurance-compliance'], red: ['cyber-security-audit'], grc: ['it-systems-audit', 'it-assurance-compliance', 'it-governance', 'dpdp-compliance'] }
const svcTitle = (slug) => sentinelServices[serviceSlugs.indexOf(slug)].title
const svcDesc = (slug) => sentinelServices[serviceSlugs.indexOf(slug)].desc

const listHeadings = {
  auditTypes: 'Audit areas', computerCrimeDetails: 'What computer crime investigation covers', services: 'Our cyber security services',
  valueOptimization: 'IT governance optimises value by', frameworks: 'Frameworks we work with', governancePillars: 'Governance pillars', dpdpServices: 'DPDP services',
}

/* ---------- Services ---------- */
function ServicesIndex() {
  return (
    <Page crumbs={[['Services']]} title="Our Services" lead="From checking for vulnerabilities to building full governance frameworks, we cover every layer of IT security and assurance.">
      <section className="bg-white py-14"><div className={wrap}>
        <Reveal as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sentinelServices.map((s, i) => (
            <li key={s.id}><ViewLink to={`services/${serviceSlugs[i]}`} className="flex h-full flex-col gap-3 rounded-2xl border border-[var(--color-line)] bg-white p-6 transition-colors hover:border-brand/40 hover:bg-tint">
              <b className="text-xl text-ink">{s.title}</b><span className="text-[15px] leading-relaxed text-slate-600">{s.desc}</span><span className="mt-auto text-sm font-bold text-brand">See how it works →</span>
            </ViewLink></li>
          ))}
        </Reveal>
        <div className="glass mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div><b className="text-lg text-ink">Not sure where to start?</b><p className="text-slate-600">Tell us about your organisation. Our team will point you in the right direction, no sales pressure.</p></div>
          <Cta to="contact">Talk to Our Team</Cta>
        </div>
      </div></section>
    </Page>
  )
}

function ServicePage({ slug }) {
  const i = serviceSlugs.indexOf(slug)
  const svc = sentinelServices[i], det = serviceDetails[slug], x = p2.svc[slug]
  const [lead, ...rest] = x.paras
  return (
    <Page crumbs={[['Services', 'services'], [svc.title]]} title={svc.title} lead={lead || svc.desc} art={<HeroArt icon={ShieldCheck} kicker="Service" items={[['Audit areas', `${(sentinelServices[i].areas || []).length || det.scope.length}`], ['You receive', det.del[0]], ['Related practice', expertise.find((p) => p.id === det.related)?.label]]} />}>
      <section className="bg-white py-14"><div className={`${wrap} grid gap-10 lg:grid-cols-[1.4fr_1fr]`}>
        <div>
          <SectionHeading eyebrow="Service overview" title={<>What this <span className="text-grad">covers.</span></>} />
          <p className="mt-5 leading-relaxed text-slate-600">{det.o}</p>
          {rest.map((p) => <p key={p} className="mt-4 leading-relaxed text-slate-600">{p}</p>)}
          <div className="mt-6 flex flex-wrap gap-3">
            <Cta to="contact" query={{ service: svc.title }}>Enquire about {svc.title}</Cta>
            <Cta to={`expertise/${det.related}`} ghost>Related expertise</Cta>
          </div>
        </div>
        <img src={det.img} alt={svc.title} loading="lazy" className="w-full rounded-2xl border border-[var(--color-line)] object-cover" />
      </div></section>

      <section className="bg-[#fbfaff] py-14"><div className={`${wrap} grid gap-5 md:grid-cols-3`}>
        {[['What we cover', det.scope], ["Who it's for", det.who], ['You receive', det.del]].map(([h, items]) => (
          <div key={h} className="glass rounded-2xl p-6"><h3 className="mb-3 text-lg font-bold text-ink">{h}</h3><Ticks items={items} /></div>
        ))}
      </div></section>

      {Object.entries(x.lists).filter(([, l]) => l?.length).map(([k, l]) => (
        <section key={k} className="bg-white py-12"><div className={wrap}>
          <h2 className="text-2xl font-bold text-ink">{listHeadings[k] || k}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {l.map(norm).map(({ title, desc }) => (
              <li key={title} className="rounded-xl border border-[var(--color-line)] bg-white p-4">
                <b className="flex items-start gap-2 text-[14.5px] text-ink">{!desc && <Check size={16} className="mt-0.5 shrink-0 text-leaf" />}{title}</b>
                {desc && <span className="mt-1 block text-[13.5px] leading-snug text-slate-600">{desc}</span>}
              </li>
            ))}
          </ul>
        </div></section>
      ))}

      <RelatedCards eyebrow="Other services" title="More from AAA Technologies" items={sentinelServices.map((s, j) => ({ to: `services/${serviceSlugs[j]}`, title: s.title, desc: s.desc, j })).filter((x) => x.j !== i).slice(0, 3)} />
      <CtaBand title={`Talk to us about ${svc.title}`} text="Our CERT-In empanelled team will scope it to your industry and your regulators." to="contact" query={{ service: svc.title }} label="Get Consultation" secondary={['services', 'All services']} />
    </Page>
  )
}

/* ---------- Expertise ---------- */
function ExpertiseIndex() {
  return (
    <Page crumbs={[['Expertise']]} title="Deep Expertise" lead="Specialist practices built on 12,700+ real engagements. Choose a practice to see sub-services, the standards we follow, our methodology and what you receive." art={<HeroArt icon={Layers} kicker="Four practices" items={expertise.map((p) => [p.label, p.stds.length + ' standards'])} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <Reveal as="ul" className="grid gap-5 md:grid-cols-2">
          {expertise.map((p) => (
            <li key={p.id}><ViewLink to={`expertise/${p.id}`} className="depth-card flex h-full flex-col gap-3 rounded-2xl border border-[var(--color-line)] bg-white p-7 transition-colors hover:bg-tint">
              <span className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">{(() => { const I = practiceIcon[p.id]; return <I size={22} /> })()}</span><span className="font-mono text-[11px] uppercase tracking-[.2em] text-brand">{p.kicker}</span></span>
              <b className="text-2xl text-ink">{p.label}</b>
              <span className="leading-relaxed text-slate-600">{p.title}</span>
              <span className="flex flex-wrap gap-2">{p.stds.slice(0, 4).map((s) => <i key={s} className="rounded-full border border-[var(--color-line)] px-3 py-0.5 text-[12px] not-italic text-[#524f78]">{s}</i>)}</span>
              <span className="mt-auto text-sm font-bold text-brand">Open practice →</span>
            </ViewLink></li>
          ))}
        </Reveal>
      </div></section>
      <CtaBand title="Not sure which practice you need?" text="Tell us about your organisation and regulators. We will point you in the right direction." to="contact" label="Get Consultation" secondary={['engagement', 'See engagement models']} />
    </Page>
  )
}

function PracticePage({ id }) {
  const cur = expertise.find((p) => p.id === id)
  return (
    <Page crumbs={[['Expertise', 'expertise'], [cur.label]]} title={cur.label} lead={cur.title} art={<HeroArt icon={practiceIcon[cur.id]} kicker={cur.kicker} items={[['Sub-services', String(cur.items.length)], ['Standards followed', String(cur.stds.length)], ['Methodology', cur.steps.length + ' steps']]} />}>
      <section className="bg-[#fbfaff] py-14"><div className={wrap}>
        <div className="glass rounded-2xl p-6 sm:p-8"><PracticePanel cur={cur} /></div>
      </div></section>
      <RelatedCards eyebrow="Related services" title={`Services that support ${cur.label}`} items={practiceServices[cur.id].map((sl) => ({ to: `services/${sl}`, title: svcTitle(sl), desc: svcDesc(sl) }))} />
      <RelatedCards eyebrow="Other practices" title="Explore the rest of our expertise" items={expertise.filter((p) => p.id !== id).map((p) => ({ to: `expertise/${p.id}`, title: p.label, kicker: p.kicker, desc: p.title }))} />
      <CtaBand title={cur.cta} text="Our CERT-In empanelled team will scope it with you." to="contact" query={{ service: cur.label }} label="Get Consultation" secondary={['expertise', 'All practices']} />
    </Page>
  )
}

/* ---------- AI Assurance ---------- */
function AiIndex() {
  return (
    <Page crumbs={[['AI Assurance']]} title="Cyber Security Through AI" lead={aiHeading.sub} art={<HeroArt icon={Sparkles} kicker="AI Assurance" items={aiSteps.map((s) => [s.n.split(' · ')[1], s.title])} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <SectionHeading eyebrow="How it works" title={<>Find. Fix. <span className="text-grad">Keep watching.</span></>} />
        <Reveal className="mt-8 grid gap-5 md:grid-cols-3">
          {aiSteps.map((s) => (
            <div key={s.n} className="glass rounded-2xl p-6" style={{ borderTop: `4px solid ${s.color}` }}>
              <p className="font-mono text-xs font-semibold" style={{ color: s.color }}>{s.n}</p>
              <h3 className="mt-2 text-xl font-bold text-ink">{s.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </Reveal>
        <div className="mt-14"><SectionHeading eyebrow="Four AI-led services" title="What's new" /></div>
        <Reveal as="ul" className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {aiServices.map((s) => (
            <li key={s.slug}><ViewLink to={`ai-assurance/${s.slug}`} className="depth-card block h-full rounded-2xl border border-[var(--color-line)] bg-white p-6 transition-all hover:-translate-y-1 hover:bg-tint">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">{(() => { const I = aiIcons[aiServices.indexOf(s)]; return <I size={22} /> })()}</span>
              <b className="text-lg text-ink">{s.title}</b><span className="mt-2 block text-[14px] text-slate-600">{s.desc}</span><span className="mt-3 block text-sm font-bold text-brand">Learn more →</span>
            </ViewLink></li>
          ))}
        </Reveal>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#1A1040] p-8 text-white">
          <div><h3 className="text-2xl font-bold">See AI assurance on your environment</h3><p className="mt-1.5 text-indigo-100/70">A pilot scoped to one application or business unit.</p></div>
          <ViewLink to="contact" query={{ service: 'Annual AI-Led Cyber Assurance' }} className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#35268F]">Request a Pilot</ViewLink>
        </div>
      </div></section>
    </Page>
  )
}

function AiServicePage({ slug }) {
  const s = aiServices.find((a) => a.slug === slug)
  const rel = expertise.find((p) => p.id === s.related)
  return (
    <Page crumbs={[['AI Assurance', 'ai-assurance'], [s.title]]} title={s.title} lead={s.desc} art={<HeroArt icon={aiIcons[aiServices.indexOf(s)]} kicker="AI-led service" items={[['Includes', s.points.length + ' capabilities'], ['Backed by practice', rel.label], ['Approach', 'AI finds, experts decide']]} />}>
      <section className="bg-white py-14"><div className={`${wrap} grid gap-8 lg:grid-cols-[1.2fr_1fr]`}>
        <div className="glass rounded-2xl p-7"><h2 className="text-xl font-bold text-ink">What's included</h2><div className="mt-4"><Ticks items={s.points} /></div>
          <div className="mt-6 flex flex-wrap gap-3"><Cta to="contact" query={{ service: s.title }}>Enquire now</Cta><Cta to={`expertise/${rel.id}`} ghost>Related: {rel.label}</Cta></div></div>
        <div className="grid gap-4">
          {aiSteps.map((a) => <div key={a.n} className={card} style={{ borderLeft: `4px solid ${a.color}` }}><p className="font-mono text-xs font-semibold" style={{ color: a.color }}>{a.n}</p><b className="text-ink">{a.title}</b></div>)}
        </div>
      </div></section>
      <RelatedCards eyebrow="More AI-led services" title="Explore the rest of AI Assurance" items={aiServices.filter((x) => x.slug !== slug).map((x) => ({ to: `ai-assurance/${x.slug}`, title: x.title, desc: x.desc }))} />
      <CtaBand title="See AI assurance on your environment" text="A pilot scoped to one application or business unit." to="contact" query={{ service: s.title }} label="Request a Pilot" secondary={['ai-assurance', 'AI Assurance overview']} />
    </Page>
  )
}

/* ---------- Engagement ---------- */
function EngagementIndex() {
  return (
    <Page crumbs={[['Engagement']]} title="Engagement Models" lead="Work with us the way your organisation buys: through a tender, a fixed project, dedicated professionals, or a single annual programme." art={<HeroArt icon={Briefcase} kicker="Three ways to engage" items={engagementModels.map((m) => [m.title.split(' / ')[0].replace('-Based Delivery', ''), m.points[0]])} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <Reveal className="grid gap-5 lg:grid-cols-3">
          {engagementModels.map((m) => (
            <div key={m.slug} className="glass flex flex-col gap-3 rounded-2xl p-7" style={m.featured ? { boxShadow: '0 0 0 2px #5240e0' } : undefined}>
              <h3 className="text-xl font-bold text-ink">{m.title}</h3><p className="text-[15px] leading-relaxed text-slate-600">{m.desc}</p><Ticks items={m.points} />
              <ViewLink to={`engagement/${m.slug}`} className="mt-auto pt-2 text-sm font-bold text-brand">Read more →</ViewLink>
            </div>
          ))}
        </Reveal>
        <div className="mt-14"><SectionHeading eyebrow="Compare" title="Which model fits?" /></div>
        <Reveal className="mt-6 overflow-x-auto rounded-2xl border border-[var(--color-line)] bg-white"><CompareTable /></Reveal>
        <div className="mt-14"><SectionHeading eyebrow="How we start" title="From first call to kickoff" /></div>
        <Reveal as="ol" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {engagementStart.map(([t, d], i) => <li key={t} className="rounded-xl border border-[var(--color-line)] bg-white p-4"><span className="font-mono text-[11px] font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span><b className="block text-[15px] text-ink">{t}</b><span className="text-[13px] text-slate-500">{d}</span></li>)}
        </Reveal>
      </div></section>
      <CtaBand title="Tell us how your organisation buys" text="Tender, GeM, NICSI, RFP, purchase order or annual contract. We will fit the model to your procurement." to="contact" label="Get Consultation" />
    </Page>
  )
}

function EngagementModelPage({ slug }) {
  const i = engagementModels.findIndex((m) => m.slug === slug), m = engagementModels[i]
  return (
    <Page crumbs={[['Engagement', 'engagement'], [m.title]]} title={m.title} lead={m.desc} art={<HeroArt icon={modelIcon[i]} kicker="Engagement model" items={[['Best for', engagementCompare.rows[0][i + 1]], ['Duration', engagementCompare.rows[2][i + 1]], ['Procurement', engagementCompare.rows[4][i + 1]]]} />}>
      <section className="bg-white py-14"><div className={`${wrap} grid gap-8 lg:grid-cols-2 lg:items-start`}>
        <div className="glass rounded-2xl p-7"><h2 className="text-xl font-bold text-ink">Highlights</h2><div className="mt-4"><Ticks items={m.points} /></div></div>
        <div className="glass rounded-2xl p-7"><h2 className="text-xl font-bold text-ink">At a glance</h2>
          <dl className="mt-4 divide-y divide-[var(--color-line)]">{engagementCompare.rows.map(([k, ...cells]) => <div key={k} className="grid grid-cols-[120px_1fr] gap-3 py-2.5 text-[14px]"><dt className="font-semibold text-brand">{k}</dt><dd className="text-slate-600">{cells[i]}</dd></div>)}</dl></div>
        <div className="lg:col-span-2"><SectionHeading eyebrow="How we start" title="From first call to kickoff" />
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{engagementStart.map(([t, d], n) => <li key={t} className="rounded-xl border border-[var(--color-line)] bg-white p-4"><span className="font-mono text-[11px] font-semibold text-brand">{String(n + 1).padStart(2, '0')}</span><b className="block text-[15px] text-ink">{t}</b><span className="text-[13px] text-slate-500">{d}</span></li>)}</ol>
        </div>
      </div></section>
      <RelatedCards eyebrow="Other models" title="Compare the other ways to engage" items={engagementModels.filter((x) => x.slug !== slug).map((x) => ({ to: `engagement/${x.slug}`, title: x.title, desc: x.desc }))} />
      <CtaBand title="Discuss this model with us" text="Share your scope and procurement route. We will come back with a proposal." to="contact" query={{ service: m.title }} label="Discuss this model" secondary={['engagement', 'Compare all models']} />
    </Page>
  )
}

/* ---------- About ---------- */
function Milestone() {
  return (
    <Page crumbs={[['About Us', 'about/overview'], ['Our Milestones']]} title="Our Milestones" lead="A legacy represented by 25+ years of uncompromising trust and digital resilience since 2000." art={<HeroArt icon={CalendarCheck} kicker="Our journey" items={[['Milestones', String(p2.milestones.length)], ['Since', '2000']]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <Reveal as="ol" className="grid gap-4 md:grid-cols-2">
          {p2.milestones.map((m) => <li key={m.year} className="flex gap-4 rounded-2xl border border-[var(--color-line)] bg-white p-5"><b className="font-mono text-2xl text-brand">{m.year}</b><span className="leading-relaxed text-slate-600">{m.desc}</span></li>)}
        </Reveal>
      </div></section>
      <RelatedCards eyebrow="Explore About Us" title="More about AAA Technologies" items={[['about/overview','Overview','Who we are and what we do'],['about/vision-mission','Vision & Mission','Our purpose and direction'],['about/milestone','Our Milestones','Our journey since 2000'],['about/awards-achievements','Awards & Achievements','Recognition we have received'],['about/management','Our Management','The people who lead us']].filter((x) => x[0] !== 'about/milestone').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

function Awards() {
  return (
    <Page crumbs={[['About Us', 'about/overview'], ['Awards & Achievements']]} title="Awards & Achievements" lead="Recognition from industry bodies and government organisations." art={<HeroArt icon={Award} kicker="Recognition" items={[['Awards listed', String(p2.awards.length)], ['Latest', String(Math.max(...p2.awards.map((a) => +a.year || 0)))]]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p2.awards.map((a, i) => (
            <li key={`${a.title}-${i}`} className="flex gap-4 rounded-2xl border border-[var(--color-line)] bg-white p-5">
              <img src={a.image} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-lg object-contain" />
              <span><span className="font-mono text-sm font-bold text-[#e2262b]">{a.year}</span><b className="block text-ink">{a.title}</b><span className="mt-1 block text-[13.5px] leading-snug text-slate-600">{a.desc}</span></span>
            </li>
          ))}
        </ul>
      </div></section>
      <RelatedCards eyebrow="Explore About Us" title="More about AAA Technologies" items={[['about/overview','Overview','Who we are and what we do'],['about/vision-mission','Vision & Mission','Our purpose and direction'],['about/milestone','Our Milestones','Our journey since 2000'],['about/awards-achievements','Awards & Achievements','Recognition we have received'],['about/management','Our Management','The people who lead us']].filter((x) => x[0] !== 'about/awards-achievements').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

function Management() {
  return (
    <Page crumbs={[['About Us', 'about/overview'], ['Our Management']]} title="Our Management" lead="People who are doing things the right way, and their brief profiles." art={<HeroArt icon={Users} kicker="Leadership" items={[['Leaders', String(leaders.length)], ['Listed', 'NSE & BSE']]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <LeaderCards items={leaders} />
      </div></section>
      <RelatedCards eyebrow="Explore About Us" title="More about AAA Technologies" items={[['about/overview','Overview','Who we are and what we do'],['about/vision-mission','Vision & Mission','Our purpose and direction'],['about/milestone','Our Milestones','Our journey since 2000'],['about/awards-achievements','Awards & Achievements','Recognition we have received'],['about/management','Our Management','The people who lead us']].filter((x) => x[0] !== 'about/management').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
      <CtaBand title="Meet the Board" text="See the directors and committees that govern the company." to="investors/board" label="Board of Directors" />
    </Page>
  )
}

function IndustriesPage() {
  return <Page crumbs={[['Industries']]} title="Industries We Serve" lead="Wherever RBI, SEBI, IRDAI, or MeitY sets the rules, we know the regulatory landscape." art={<HeroArt icon={Layers} kicker="Industries" items={[['Served', '12+'], ['Regulators', 'RBI · SEBI · IRDAI · MeitY']]} />}><Industries /></Page>
}

/* ---------- Contact (real API, same endpoint as the main site) ---------- */
const serviceOptions = [...new Set([...sentinelServices.map((s) => s.title), ...expertise.map((p) => p.label), ...aiServices.map((a) => a.title), ...engagementModels.map((m) => m.title), 'Other'])]
const empty = { fullName: '', email: '', phone: '', organization: '', service: '', requirements: '' }

// Office addresses as shown on the official contact page (aaatechnologies.co.in/contact).
const offices = [
  { name: 'Mumbai Office', tag: 'Head office', address: '278-280, F Wing, Solaris 1, Saki Vihar Road, Opp. L&T Gate No.6, Powai, Andheri East, Mumbai 400 072, India.' },
  { name: 'Noida Office', tag: 'Noida', address: 'Image Tower, Noida Sector 132, B-27, 7th Floor, Shahpur Govardhanpur Bangar, Noida, Uttar Pradesh 201304, India.' },
]
const mapQuery = (a) => encodeURIComponent(a.replace(/\.$/, ''))

// Left column of the contact page: compact 2-up direct contact, interactive Mumbai/Noida office cards, and synced map.
function ContactInfo({ activeOffice, onSelectOffice }) {
  const direct = [
    { icon: Phone, label: 'Phone', value: '+91 22 2857 3815 / 16', href: company.phoneHref },
    { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
  ]
  const office = offices[activeOffice]
  return (
    <div className="space-y-4">
      <ul className="grid divide-y divide-[var(--color-line)] overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {direct.map(({ icon: Icon, label, value, href }) => (
          <li key={label}>
            <a href={href} className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-tint/50">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon size={16} /></span>
              <span className="min-w-0">
                <small className="block font-mono text-[10.5px] uppercase tracking-[.16em] text-slate-400">{label}</small>
                <span className="block truncate text-[13.5px] font-semibold text-ink">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="grid gap-3 sm:grid-cols-2">
        {offices.map((o) => (
          <div key={o.name} className="rounded-2xl border border-[var(--color-line)] bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand"><MapPin size={14} /></span>
                <b className="text-[14px] text-ink">{o.name}</b>
              </span>
              <span className="rounded-full bg-tint px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-brand">{o.tag}</span>
            </div>
            <address className="mt-2 block text-[12.5px] not-italic leading-relaxed text-slate-600">{o.address}</address>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-line)] bg-[#fbfaff] px-4 py-2.5">
          <div className="inline-flex rounded-lg border border-[var(--color-line)] bg-white p-0.5" role="tablist" aria-label="Select office map">
            {offices.map((o, i) => (
              <button key={o.name} type="button" role="tab" aria-selected={i === activeOffice} onClick={() => onSelectOffice(i)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${i === activeOffice ? 'bg-brand text-white' : 'text-slate-600 hover:text-ink'}`}>
                {o.name.replace(' Office', '')}
              </button>
            ))}
          </div>
          <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery(office.address)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
            Open in Maps <ArrowUpRight size={13} />
          </a>
        </div>
        <iframe
          key={office.name}
          title={`Map of ${office.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[255px] w-full border-0 bg-tint"
          src={`https://maps.google.com/maps?q=${mapQuery(office.address)}&z=15&output=embed`}
        />
      </div>
    </div>
  )
}

function Contact() {
  const [activeOffice, setActiveOffice] = useState(0)
  const pre = new URLSearchParams(window.location.search).get('service') || ''
  const { f, errors, status, busy, trap, setTrap, field: bind, errorId, submit } = useEnquiryForm({ ...empty, service: serviceOptions.includes(pre) ? pre : '' }, { prefix: 'contact', serviceOptions: ['', ...serviceOptions] })
  const inp = (k) => `w-full rounded-xl border px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition focus:bg-white focus:outline-none ${errors[k] ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600' : 'border-[var(--color-line)] bg-white focus:border-brand'}`
  const lbl = 'mb-1.5 block text-[13px] font-semibold text-slate-600'
  const star = <span className="ml-0.5 text-rose-500" aria-hidden="true">*</span>
  const msg = (k) => (
    <span id={errorId(k)} role="alert" className="mt-1 flex min-h-[16px] items-center gap-1 text-xs text-rose-600">
      {errors[k] && <><AlertCircle size={12} className="shrink-0" aria-hidden="true" /><span>{errors[k]}</span></>}
    </span>
  )
  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={`contact-${k}`} className={lbl}>{label}{star}</label>
      <input className={inp(k)} {...bind(k)} {...props} />
      {msg(k)}
    </div>
  )
  return (
    <Page crumbs={[['Contact Us']]} title="Get Consultation" lead="Tell us about your organisation. Our CERT-In empanelled team will point you in the right direction, with no sales pressure." art={<HeroArt icon={MapPin} kicker="Contact" items={[['Phone', company.phone], ['Email', company.email]]} />}>
      <section className="bg-white py-12"><div className={`${wrap} grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]`}>
        <ContactInfo activeOffice={activeOffice} onSelectOffice={setActiveOffice} />
        <form onSubmit={submit} noValidate className="glass rounded-2xl p-6 sm:p-7">
          <h2 className="text-xl font-bold text-ink">Send us a message</h2>
          <p className="mt-1 text-[13.5px] text-slate-500">All fields marked with * are required.</p>
          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
            {field('fullName', 'Full name', { autoComplete: 'name', placeholder: 'Enter your full name' })}
            {field('organization', 'Organisation', { autoComplete: 'organization', placeholder: 'Company or organisation name' })}
            {field('email', 'Work email', { type: 'email', autoComplete: 'email', placeholder: 'name@company.com' })}
            {field('phone', 'Phone', { type: 'tel', inputMode: 'numeric', autoComplete: 'tel', placeholder: '10-digit mobile number' })}
            <div className="sm:col-span-2">
              <label htmlFor="contact-service" className={lbl}>Service of interest{star}</label>
              <select className={inp('service')} {...bind('service')}>
                <option value="">Select service</option>{serviceOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
              {msg('service')}
            </div>
            <div className="sm:col-span-2">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label htmlFor="contact-requirements" className="text-[13px] font-semibold text-slate-600">How can we help?{star}</label>
                <span className="font-mono text-[11px] text-slate-400">{f.requirements.trim().length < MIN_REQUIREMENTS ? `Min ${MIN_REQUIREMENTS} chars · ` : ''}{f.requirements.length}/{LIMITS.requirements}</span>
              </div>
              <textarea className={`${inp('requirements')} min-h-[110px] resize-y`} placeholder="Briefly describe your audit or compliance goals..." {...bind('requirements')} />
              {msg('requirements')}
            </div>
          </div>
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" value={trap} onChange={(e) => setTrap(e.target.value)} />
          <button type="submit" disabled={busy} aria-busy={busy} className="btn-primary mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white disabled:opacity-60 sm:w-auto sm:px-7">{busy && <Loader2 size={16} className="animate-spin" />}{busy ? 'Sending…' : 'Send enquiry'}</button>
          {status && <p role="status" className={`mt-4 rounded-xl border p-4 text-sm ${status.ok ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-900' : 'border-rose-500/30 bg-rose-500/10 text-rose-900'}`}>{status.message}</p>}
        </form>
      </div></section>
    </Page>
  )
}

function NotFound({ view }) {
  return (
    <Page crumbs={[['Page not found']]} title="Page not found" lead={`There is no page at /${view}.`}>
      <section className="bg-white py-14"><div className={wrap}><Cta to="services">Browse our services</Cta></div></section>
    </Page>
  )
}

export function resolveExtraView(view) {
  const [a, b] = view.split('/')
  if (view === 'services') return <ServicesIndex />
  if (a === 'services' && serviceSlugs.includes(b)) return <ServicePage slug={b} />
  if (view === 'expertise') return <ExpertiseIndex />
  if (a === 'expertise' && expertise.some((p) => p.id === b)) return <PracticePage id={b} />
  if (view === 'ai-assurance') return <AiIndex />
  if (a === 'ai-assurance' && aiServices.some((s) => s.slug === b)) return <AiServicePage slug={b} />
  if (view === 'engagement') return <EngagementIndex />
  if (a === 'engagement' && engagementModels.some((m) => m.slug === b)) return <EngagementModelPage slug={b} />
  if (view === 'about/milestone') return <Milestone />
  if (view === 'about/awards-achievements') return <Awards />
  if (view === 'about/management') return <Management />
  if (view === 'industries') return <IndustriesPage />
  if (view === 'contact') return <Contact />
  return <NotFound view={view} />
}
