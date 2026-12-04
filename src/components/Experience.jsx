import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { experience } from '../data/portfolioData'
import { fadeUp, reveal } from './motion'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHeading title="Experience" description="Practical work on a production fintech platform." />
        <ol ref={ref} className="relative space-y-10 pl-8 sm:pl-12">
          <span className="absolute bottom-0 left-[7px] top-2 w-0.5 bg-line" aria-hidden="true" />
          <motion.span className="absolute bottom-0 left-[7px] top-2 w-0.5 origin-top bg-gradient-to-b from-blue to-cyan" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          {experience.map((job) => (
            <motion.li key={job.company} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="relative">
              <span className="absolute -left-8 top-8 size-4 rounded-full border-4 border-ink bg-cyan ring-2 ring-cyan/40 sm:-left-12" aria-hidden="true" />
              <article className="card p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-2xl font-bold">{job.role}</h3>
                    <p className="mt-1 text-lg text-blue">{job.company}, <span className="text-muted">{job.location}</span></p>
                  </div>
                  <p className="tag self-start whitespace-nowrap">{job.duration}</p>
                </div>
                <motion.ul {...reveal} className="mt-6 space-y-3.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-muted">
                      <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
                      <span className="max-w-[80ch]">{point}</span>
                    </li>
                  ))}
                </motion.ul>
                <ul className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Technologies used">
                  {job.technologies.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
