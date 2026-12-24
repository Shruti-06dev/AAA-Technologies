import { useEffect, useState } from 'react'
import { AlertCircle, Download, Calendar, MapPin, Briefcase, Check, X, Rocket, Target, Heart, ShieldCheck, BarChart3, Building2, Camera, TrendingUp, ClipboardCheck, ScrollText } from 'lucide-react'
import { validateEnquiry, normalizePhone, LIMITS } from '../lib/enquiry'
import data from '../data/corporatePages.json'
import { SectionHeading, Reveal } from '../components/common/ui'
import { Page, wrap, card, HeroArt, CtaBand, RelatedCards } from '../components/layout/PageShell'
import { resolveExtraView } from './ServicePages'
import LogoCarousel from '../components/common/LogoCarousel'
import { LeaderCards } from '../components/sections/LeadershipReel'
import { ProductDetail, findProduct } from './ProductPages'
import { BlogIndex, BlogDetail, findBlog } from './BlogPages'

function Overview() {
  const tags = ['Banking', 'Insurance', 'Financial Institutions', 'NBFCs', 'Regulatory Bodies', 'Government', 'Municipalities', 'Corporations', 'Payment Gateways', 'Stock Brokers', 'Education', 'Travel and Transport', 'Hospitality', 'Manufacturing', 'Infrastructure', 'Healthcare', 'Information Technology', 'ITeS', 'Ports', 'Power', 'Trading Corporations', 'Entertainment', 'E-Tendering', 'Defense', 'Refineries']
  return (
    <Page crumbs={[['About Us', 'about/overview'], ['Overview']]} title="Enabling Organisations" lead="To identify issues of Cyber Security & IT Corporate Governance and providing Assessment | Assurance | Accountability | Intelligence Services." art={<HeroArt icon={Building2} kicker="AAA Technologies" items={[['Founded', '2000'], ['CERT-In empanelled', '2005'], ['Listed', 'NSE & BSE']]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <SectionHeading eyebrow="Corporate origins" title={<>Established <span className="text-grad">October 2000.</span></>} sub="AAA Technologies Private Limited was incorporated at Mumbai as a Private Limited Company in October 2000 with a vision of a world where each day is safer and more secure than the one before." />
        <Reveal className="mt-8 grid gap-5 lg:grid-cols-3">
          <div className={card}><p className="leading-relaxed text-slate-600">Subsequently, the company was converted into a Public Limited Company and consequently the name of the Company was changed to <b className="text-ink">&ldquo;AAA Technologies Limited&rdquo;</b> w.e.f. 03-08-2020.</p></div>
          <div className={card}><BarChart3 className="text-brand" /><h3 className="mt-2 font-bold text-ink">Exchange Listing</h3><p className="mt-1 leading-relaxed text-slate-600">Listed on National Stock Exchange Limited - Emerge Platform (NSE Emerge Platform) on 13th October, 2020. Migrated from NSE Emerge to NSE Main Board and simultaneously listed on BSE Main Board on 28th November, 2022.</p></div>
          <div className={card}><ShieldCheck className="text-brand" /><h3 className="mt-2 font-bold text-ink">Quality Standard</h3><p className="mt-1 leading-relaxed text-slate-600">The Company is an ISO 9001:2015 and ISO 27001:2022 Certified Company.</p></div>
        </Reveal>
      </div></section>
      <section className="bg-[#fbfaff] py-14"><div className={wrap}>
        <Reveal className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-center">
          <p className="text-lg leading-relaxed text-slate-600">The Company has kept its focus exclusively on IT Systems Audit, Cyber Security Audit, IT Security Audit, IT Assurance &amp; Compliance and IT Governance since incorporation, and has been rendering these services for 25+ years with cumulative expertise of more than 1000+ man years.</p>
          <div className="grid grid-cols-2 gap-4">
            {[['25+', 'Years depth'], ['1000+', 'Man years']].map(([v, l]) => <div key={l} className="glass rounded-2xl p-5 text-center"><b className="block text-3xl font-extrabold text-brand">{v}</b><span className="text-sm text-slate-600">{l}</span></div>)}
          </div>
        </Reveal>
      </div></section>
      <section className="bg-white py-14"><div className={wrap}>
        <SectionHeading eyebrow="Industry agnostic" title={<>No dependency on <span className="text-grad">any single industry.</span></>} sub="Assignments completed for companies and institutions across a wide range of industries." />
        <Reveal as="ul" className="mt-8 flex flex-wrap gap-2.5">
          {tags.map((t) => <li key={t} className="rounded-full border border-brand/25 bg-brand/10 px-4 py-1.5 text-[13.5px] font-semibold text-ink">{t}</li>)}
        </Reveal>
      </div></section>
      <section className="bg-[#fbfaff] py-10"><div className={wrap}>
        <p className="mb-4 text-center text-[15px] text-slate-600">As a testimonial to our expertise, regulatory bodies and prominent organisations have chosen to confer unto us empanelment.</p>
      </div><LogoCarousel /></section>
      <RelatedCards eyebrow="Explore About Us" title="More about AAA Technologies" items={[['about/overview','Overview','Who we are and what we do'],['about/vision-mission','Vision & Mission','Our purpose and direction'],['about/milestone','Our Milestones','Our journey since 2000'],['about/awards-achievements','Awards & Achievements','Recognition we have received'],['about/management','Our Management','The people who lead us']].filter((x) => x[0] !== 'about/overview').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
      <CtaBand title="Work with AAA Technologies" text="Talk to our CERT-In empanelled team about your audit and assurance needs." to="contact" label="Get Consultation" secondary={['services', 'Our services']} />
    </Page>
  )
}

function VisionMission() {
  const values = [['Integrity', 'Upholding the highest moral and ethical standards in everything we do.'], ['Excellence', 'Striving for perfection and delivering superior quality consistently.'], ['Innovation', 'Continuously evolving our methodologies to counter emerging threats.']]
  return (
    <Page crumbs={[['About Us', 'about/overview'], ['Vision & Mission']]} title="Vision & Mission" lead="Defining our purpose and charting the course for global leadership in Cyber Security and IT assurance." art={<HeroArt icon={Target} kicker="Assessment · Assurance" items={[['A', 'Assessment'], ['A', 'Assurance'], ['A', 'Accountability']]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <Reveal className="grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-2xl p-8"><Rocket className="text-brand" /><h2 className="mt-3 text-2xl font-bold text-ink">Our Vision</h2><p className="mt-2 leading-relaxed text-slate-600">To be the global leader in providing innovative and reliable Information Security, Audit, and Governance services, empowering organisations to thrive in the digital age with absolute confidence.</p></div>
          <div className="glass rounded-2xl p-8"><Target className="text-brand" /><h2 className="mt-3 text-2xl font-bold text-ink">Our Mission</h2><p className="mt-2 leading-relaxed text-slate-600">We are committed to delivering excellence through specialized professional services that safeguard assets, ensure compliance, and mitigate risks. Our mission is to build trust through integrity, expertise, and continuous innovation.</p></div>
        </Reveal>
        <div className="mt-14"><SectionHeading eyebrow="Core values" title={<>What defines <span className="text-grad">us.</span></>} /></div>
        <Reveal className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map(([t, d]) => <div key={t} className={card}><Heart className="text-[#e2262b]" /><h3 className="mt-2 text-lg font-bold text-ink">{t}</h3><p className="mt-1 text-slate-600">{d}</p></div>)}
        </Reveal>
      </div></section>
      <RelatedCards eyebrow="Explore About Us" title="More about AAA Technologies" items={[['about/overview','Overview','Who we are and what we do'],['about/vision-mission','Vision & Mission','Our purpose and direction'],['about/milestone','Our Milestones','Our journey since 2000'],['about/awards-achievements','Awards & Achievements','Recognition we have received'],['about/management','Our Management','The people who lead us']].filter((x) => x[0] !== 'about/vision-mission').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

function Gallery() {
  const [cat, setCat] = useState(data.galleryCategories[0])
  const [open, setOpen] = useState(null)
  const items = cat === data.galleryCategories[0] ? data.galleryItems : data.galleryItems.filter((i) => i.category === cat)
  useEffect(() => {
    const on = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])
  return (
    <Page crumbs={[['About Us', 'about/overview'], ['Gallery & Events']]} title="Gallery & Events" lead="Capturing moments of professional excellence and corporate culture." art={<HeroArt icon={Camera} kicker="Gallery & Events" items={[['Categories', String(data.galleryCategories.length - 1)], ['Photos', String(data.galleryItems.length)]]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <div role="tablist" aria-label="Gallery categories" className="flex flex-wrap gap-2">
          {data.galleryCategories.map((c) => <button key={c} role="tab" aria-selected={c === cat} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${c === cat ? 'border-brand bg-brand text-white' : 'border-[var(--color-line)] bg-white text-slate-600 hover:bg-tint'}`}>{c}</button>)}
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((g) => (
            <li key={g.id}>
              <button onClick={() => setOpen(g)} className="group block w-full overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white text-left transition-shadow hover:shadow-lg">
                <img src={g.image} alt={g.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="block p-4"><span className="text-[11px] font-semibold uppercase tracking-wider text-brand">{g.category}</span><b className="mt-1 block text-ink">{g.title}</b><span className="mt-1 flex items-center gap-1.5 text-[13px] text-slate-500"><Calendar size={13} /> {g.date}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div></section>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4">
          <button aria-label="Close" className="absolute right-5 top-5 text-white"><X /></button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-4xl">
            <img src={open.image} alt={open.title} className="max-h-[75vh] w-full rounded-xl object-contain" />
            <figcaption className="mt-3 text-center text-white"><b>{open.title}</b> · {open.category} · {open.date}</figcaption>
          </figure>
        </div>
      )}
      <RelatedCards eyebrow="Explore About Us" title="More about AAA Technologies" items={[['about/overview','Overview','Who we are and what we do'],['about/vision-mission','Vision & Mission','Our purpose and direction'],['about/milestone','Our Milestones','Our journey since 2000'],['about/awards-achievements','Awards & Achievements','Recognition we have received'],['about/management','Our Management','The people who lead us']].filter((x) => x[0] !== 'about/gallery-events').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

const cats = [['annual-report', 'Annual Report'], ['investor-presentation', 'Investor Presentation'], ['shareholding-pattern', 'Shareholding Pattern'], ['policies', 'Policies'], ['financial-results', 'Financial Results'], ['notices', 'Notices'], ['annual-return', 'Annual Return'], ['notice-board-meeting', 'Notice of Board Meeting'], ['scrutinizers-report', 'Scrutinizers Report'], ['press-release', 'Press Release'], ['chairman-communication', "Chairman's Communication"], ['prospectus', 'Prospectus'], ['others', 'Others']]

function InvestorRelations() {
  const [cat, setCat] = useState('annual-report')
  const [year, setYear] = useState('All')
  const folders = data.reportData[cat]?.data || {}
  const years = ['All', ...Object.keys(folders).filter((k) => k !== 'Archive').sort().reverse(), ...(folders.Archive ? ['Archive'] : [])]
  const docs = Object.entries(folders).flatMap(([y, files]) => (year === 'All' || year === y ? files.map((f) => ({ ...f, year: y })) : []))
  const pick = (c) => { setCat(c); setYear('All') }
  return (
    <Page crumbs={[['Investor Relations']]} title="Investor Relations" lead="Reports, policies, results and notices for shareholders of AAA Technologies Limited." art={<HeroArt icon={TrendingUp} kicker="Investor Relations" items={[['Listed', 'NSE & BSE'], ['Main boards since', '28 Nov 2022'], ['Document categories', String(Object.keys(data.reportData).length)]]} />}>
      <section className="bg-white py-14"><div className={`${wrap} grid gap-8 lg:grid-cols-[280px_1fr]`}>
        <div role="tablist" aria-label="Document categories" className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {cats.map(([id, label]) => <button key={id} role="tab" aria-selected={id === cat} onClick={() => pick(id)} className={`shrink-0 rounded-xl border px-4 py-3 text-left text-[14.5px] font-semibold transition-all ${id === cat ? 'glass border-[var(--color-line)] bg-[#f3f1fc] text-ink' : 'border-transparent text-slate-600 hover:bg-tint/60'}`}>{label}</button>)}
        </div>
        <div>
          <div className="flex flex-wrap gap-2" aria-label="Filter by year">
            {years.map((y) => <button key={y} onClick={() => setYear(y)} className={`rounded-full border px-3.5 py-1.5 text-[13px] font-semibold ${y === year ? 'border-brand bg-brand text-white' : 'border-[var(--color-line)] text-slate-600 hover:bg-tint'}`}>{y}</button>)}
          </div>
          {docs.length === 0 ? <p className="mt-8 text-slate-500">No documents in this category yet.</p> : (
            <ul className="mt-6 divide-y divide-[var(--color-line)] rounded-2xl border border-[var(--color-line)] bg-white">
              {docs.map((d) => (
                <li key={`${d.year}-${d.title}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <span><b className="block text-ink">{d.title}</b><span className="text-[13px] text-slate-500">{d.year} · {d.size}</span></span>
                  <a href={encodeURI(d.url)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-brand/30 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand/5"><Download size={15} /> Download</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div></section>
      <RelatedCards eyebrow="Investors" title="More for investors" items={[['investors/relations','Investor Relations','Reports, policies, results and notices'],['investors/board','Board of Directors','The board that governs the company'],['investors/committees','Committees of the Board','Governance oversight committees'],['investors/grievances','Investor Grievances','Raise or track a grievance']].filter((x) => x[0] !== 'investors/relations').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

function Board() {
  return (
    <Page crumbs={[['Board of Directors']]} title="Board of Directors" lead="Governance through wisdom, expertise, and principled leadership." art={<HeroArt icon={Building2} kicker="Board of Directors" items={[['Directors', String(data.boardMembers.length)], ['Listed', 'NSE & BSE']]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <LeaderCards items={data.boardMembers} />
      </div></section>
      <RelatedCards eyebrow="Investors" title="More for investors" items={[['investors/relations','Investor Relations','Reports, policies, results and notices'],['investors/board','Board of Directors','The board that governs the company'],['investors/committees','Committees of the Board','Governance oversight committees'],['investors/grievances','Investor Grievances','Raise or track a grievance']].filter((x) => x[0] !== 'investors/board').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

function Committees() {
  const [id, setId] = useState(data.committees[0].id)
  const cur = data.committees.find((c) => c.id === id)
  return (
    <Page crumbs={[['Committees of the Board']]} title="Committees of the Board" lead="Ensuring transparency, accountability and corporate excellence through dedicated governance oversight." art={<HeroArt icon={ClipboardCheck} kicker="Governance" items={[['Committees', String(data.committees.length)], ['Listed', 'NSE & BSE']]} />}>
      <section className="bg-white py-14"><div className={`${wrap} grid gap-8 lg:grid-cols-[320px_1fr]`}>
        <div role="tablist" aria-label="Committees" className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {data.committees.map((c) => <button key={c.id} role="tab" aria-selected={c.id === id} onClick={() => setId(c.id)} className={`shrink-0 rounded-xl border px-4 py-3.5 text-left text-[14.5px] font-semibold ${c.id === id ? 'glass border-[var(--color-line)] bg-[#f3f1fc] text-ink' : 'border-transparent text-slate-600 hover:bg-tint/60'}`}>{c.title}</button>)}
        </div>
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-ink">{cur.title}</h2>
          <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[420px] text-left text-[14px]">
            <thead><tr className="bg-[#f3f1fc] text-ink"><th className="px-4 py-3">Name of the member</th><th className="px-4 py-3">Nature of directorship</th></tr></thead>
            <tbody>{cur.members.map((m) => <tr key={m.name} className="border-t border-[var(--color-line)]"><td className="px-4 py-3 font-semibold text-ink">{m.name}</td><td className="px-4 py-3 text-slate-600">{m.nature}</td></tr>)}</tbody>
          </table></div>
        </div>
      </div></section>
      <RelatedCards eyebrow="Investors" title="More for investors" items={[['investors/relations','Investor Relations','Reports, policies, results and notices'],['investors/board','Board of Directors','The board that governs the company'],['investors/committees','Committees of the Board','Governance oversight committees'],['investors/grievances','Investor Grievances','Raise or track a grievance']].filter((x) => x[0] !== 'investors/committees').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

function Grievances() {
  const rows = [['Name', 'Mr. Sagar Shah'], ['Address', '278-280, F Wing, Solaris 1, Saki Vihar Road, Opp. L&T Gate No. 6, Powai, Andheri (East), Mumbai - 400072, Maharashtra, India.'], ['Mobile No.', '9920702677'], ['Email Address', <a key="m" className="font-semibold text-brand hover:underline" href="mailto:cs@aaatechnologies.co.in">cs@aaatechnologies.co.in</a>]]
  return (
    <Page crumbs={[['Investor Grievances']]} title="Investor Grievances" lead="Ensuring transparency, accountability and corporate excellence through dedicated governance oversight." art={<HeroArt icon={ScrollText} kicker="Investor Grievances" items={[['Listed', 'NSE & BSE'], ['Email', 'info@aaatechnologies.co.in']]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <div className="glass max-w-3xl rounded-2xl p-6">
          <h2 className="text-xl font-bold text-ink">Company Secretary and Compliance Officer</h2>
          <table className="mt-4 w-full text-left text-[15px]"><tbody>{rows.map(([k, v]) => <tr key={k} className="border-t border-[var(--color-line)] align-top"><th scope="row" className="w-40 py-3 pr-4 font-semibold text-brand">{k}</th><td className="py-3 text-slate-600">{v}</td></tr>)}</tbody></table>
        </div>
      </div></section>
      <RelatedCards eyebrow="Investors" title="More for investors" items={[['investors/relations','Investor Relations','Reports, policies, results and notices'],['investors/board','Board of Directors','The board that governs the company'],['investors/committees','Committees of the Board','Governance oversight committees'],['investors/grievances','Investor Grievances','Raise or track a grievance']].filter((x) => x[0] !== 'investors/grievances').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

function Careers() {
  const [f, setF] = useState({ name: '', email: '', phone: '', role: data.jobOpenings[0].title, msg: '' })
  const [errs, setErrs] = useState({})
  const check = (vals) => {
    const e = validateEnquiry({ fullName: vals.name, email: vals.email, phone: vals.phone, organization: 'Candidate', service: vals.role, requirements: vals.msg })
    const out = {}
    if (e.fullName) out.name = e.fullName
    if (e.email) out.email = e.email
    if (e.phone) out.phone = e.phone
    if (e.requirements) out.msg = e.requirements
    return out
  }
  const onChange = (k) => (ev) => {
    const v = k === 'phone' ? normalizePhone(ev.target.value) : ev.target.value
    const next = { ...f, [k]: v }
    setF(next)
    if (errs[k]) setErrs((p) => { const n = { ...p }; const m = check(next)[k]; if (m) n[k] = m; else delete n[k]; return n })
  }
  const onBlur = (k) => () => {
    const raw = f[k]
    const cleaned = k === 'phone' ? normalizePhone(raw) : typeof raw === 'string' && k !== 'role' ? raw.trim() : raw
    const next = cleaned !== raw ? { ...f, [k]: cleaned } : f
    if (cleaned !== raw) setF(next)
    setErrs((p) => { const n = { ...p }; const m = check(next)[k]; if (m) n[k] = m; else delete n[k]; return n })
  }
  const apply = (role) => { setF((s) => ({ ...s, role })); document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' }) }
  // The main site's careers page has no submit API (it lists hr@aaatechnologies.co.in), so applications go by email.
  const submit = (e) => {
    e.preventDefault()
    const nextErrs = check(f)
    setErrs(nextErrs)
    const first = Object.keys(nextErrs)[0]
    if (first) {
      const el = document.getElementById(`career-${first}`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el?.focus({ preventScroll: true })
      return
    }
    const body = `Name: ${f.name.trim()}\nEmail: ${f.email.trim()}\nPhone: ${f.phone.trim()}\nRole: ${f.role}\n\n${f.msg.trim()}`
    window.location.href = `mailto:hr@aaatechnologies.co.in?subject=${encodeURIComponent(`Career enquiry: ${f.role}`)}&body=${encodeURIComponent(body)}`
  }
  const inp = (k) => `mt-1 w-full rounded-lg border px-3.5 py-2.5 text-[15px] outline-none transition ${errs[k] ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600' : 'border-[var(--color-line)] bg-white focus:border-brand'}`
  const star = <span className="ml-0.5 text-rose-500" aria-hidden="true">*</span>
  const errLine = (k) => errs[k] && <span role="alert" className="mt-1 flex items-center gap-1 text-xs font-normal text-rose-600"><AlertCircle size={12} className="shrink-0" aria-hidden="true" /><span>{errs[k]}</span></span>
  return (
    <Page crumbs={[['Careers']]} title="Careers" lead="A legacy represented by 25+ years of uncompromising trust and digital resilience since 2000." art={<HeroArt icon={Briefcase} kicker="Careers" items={[['Open roles', String(data.jobOpenings.length)], ['Hiring steps', String(data.hiringSteps.length)], ['Since', '2000']]} />}>
      <section className="bg-white py-14"><div className={wrap}>
        <Reveal className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[['Total Team', '200+'], ['First Listed', '2020'], ['Experience', '25+ Yrs'], ['Audit depth', '10,000+']].map(([l, v]) => <div key={l} className="glass rounded-2xl p-5 text-center"><b className="block text-3xl font-extrabold text-brand">{v}</b><span className="text-sm text-slate-600">{l}</span></div>)}
        </Reveal>
        <div className="mt-14"><SectionHeading eyebrow="How we hire" title="Our hiring process" /></div>
        <Reveal as="ol" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.hiringSteps.map((s, i) => <li key={s.title} className="rounded-xl border border-[var(--color-line)] bg-white p-4"><span className="font-mono text-[11px] font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span><b className="block text-ink">{s.title}</b><span className="text-[13px] text-slate-500">{s.desc}</span></li>)}
        </Reveal>
        <div className="mt-14"><SectionHeading eyebrow="Open positions" title="Current openings" /></div>
        <Reveal className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.jobOpenings.map((j) => (
            <div key={j.title} className={`${card} flex flex-col`}>
              <Briefcase className="text-brand" size={20} />
              <h3 className="mt-2 text-lg font-bold text-ink">{j.title}</h3>
              <p className="text-[13px] text-slate-500">{j.dept} · <MapPin size={12} className="inline" /> {j.location} · {j.type}</p>
              <ul className="mt-3 flex-1 space-y-1.5">{j.bullets.map((b) => <li key={b} className="flex gap-2 text-[14px] text-slate-600"><Check size={15} className="mt-0.5 shrink-0 text-leaf" /> {b}</li>)}</ul>
              <button onClick={() => apply(j.title)} className="btn-primary mt-4 self-start rounded-lg px-4 py-2.5 text-sm font-bold text-white">Apply Now</button>
            </div>
          ))}
        </Reveal>
        <form id="enquiry-form" onSubmit={submit} noValidate className="glass mt-14 grid max-w-3xl scroll-mt-32 gap-4 rounded-2xl p-6 sm:grid-cols-2">
          <h2 className="text-xl font-bold text-ink sm:col-span-2">Begin your journey with us</h2>
          <p className="-mt-2 text-slate-600 sm:col-span-2">Leave your details below and our talent acquisition team will reach out to you.</p>
          <label className="text-sm font-semibold text-ink">Name{star}<input id="career-name" maxLength={LIMITS.fullName} className={inp('name')} placeholder="Enter your full name" value={f.name} onChange={onChange('name')} onBlur={onBlur('name')} autoComplete="name" aria-invalid={!!errs.name} />{errLine('name')}</label>
          <label className="text-sm font-semibold text-ink">Email{star}<input id="career-email" maxLength={LIMITS.email} type="email" className={inp('email')} placeholder="name@example.com" value={f.email} onChange={onChange('email')} onBlur={onBlur('email')} autoComplete="email" aria-invalid={!!errs.email} />{errLine('email')}</label>
          <label className="text-sm font-semibold text-ink">Phone{star}<input id="career-phone" maxLength={16} type="tel" inputMode="numeric" className={inp('phone')} placeholder="10-digit mobile number" value={f.phone} onChange={onChange('phone')} onBlur={onBlur('phone')} autoComplete="tel" aria-invalid={!!errs.phone} />{errLine('phone')}</label>
          <label className="text-sm font-semibold text-ink">Role<select className={inp('role')} value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}>{data.jobOpenings.map((j) => <option key={j.title}>{j.title}</option>)}</select></label>
          <label className="text-sm font-semibold text-ink sm:col-span-2">Message{star}<textarea id="career-msg" maxLength={LIMITS.requirements} className={`${inp('msg')} min-h-[100px]`} placeholder="Briefly describe your experience and interest..." value={f.msg} onChange={onChange('msg')} onBlur={onBlur('msg')} aria-invalid={!!errs.msg} />{errLine('msg')}</label>
          <button type="submit" className="btn-primary justify-self-start rounded-lg px-6 py-3 text-sm font-bold text-white">Send enquiry</button>
        </form>
      </div></section>
      <RelatedCards eyebrow="About Us" title="Get to know AAA Technologies" items={[['about/overview','Overview','Who we are and what we do'],['about/vision-mission','Vision & Mission','Our purpose and direction'],['about/milestone','Our Milestones','Our journey since 2000'],['about/awards-achievements','Awards & Achievements','Recognition we have received'],['about/management','Our Management','The people who lead us']].filter((x) => x[0] !== 'x').slice(0, 3).map(([to, title, desc]) => ({ to, title, desc }))} />
    </Page>
  )
}

export default function SentinelViews({ view }) {
  const base = { 'about/overview': Overview, 'about/vision-mission': VisionMission, 'about/gallery-events': Gallery, 'investors/relations': InvestorRelations, 'investors/board': Board, 'investors/committees': Committees, 'investors/grievances': Grievances, careers: Careers, blog: BlogIndex }
  const product = findProduct(view)
  if (product) return <ProductDetail product={product} />
  const post = findBlog(view)
  if (post) return <BlogDetail post={post} />
  const V = base[view]
  return V ? <V /> : resolveExtraView(view)
}
