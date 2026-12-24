import { motion } from 'framer-motion'
import { journey, facts } from '../../data/content'
import { SectionHeading } from '../common/ui'

export default function Journey() {
  return (
    <section id="journey" className="relative bg-tint/60 py-12 lg:py-16">
      <div className="mx-auto max-w-none px-[clamp(1.125rem,4.5vw,5.5rem)]">
        <SectionHeading eyebrow="Our Journey" title={<>{facts.yearsPlus}+ Years. One Focus. <span className="text-grad">Cyber Security Audit.</span></>} sub={`From a two-person IS audit firm in ${facts.founded} to a stock-exchange-listed Cyber Security audit company serving clients globally, here is how we got here.`} />
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((m, i) => (
            <motion.li key={m.year} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: (i % 4) * 0.12 }} className="group relative">
              <div className="relative mb-5 flex items-center">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] bg-white font-mono text-sm font-bold text-brand shadow-sm transition-colors duration-300 group-hover:bg-brand group-hover:text-white">{String(i + 1).padStart(2, '0')}</span>
                <motion.span className="absolute left-5 right-[-2rem] h-px origin-left bg-gradient-to-r from-brand/50 to-transparent max-lg:hidden" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3 + (i % 4) * 0.12 }} aria-hidden="true" />
              </div>
              <h3 className="text-[17px] font-semibold text-ink"><span className="text-brand">{m.year}:</span> {m.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{m.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
