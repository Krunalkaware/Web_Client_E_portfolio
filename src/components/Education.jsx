import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData'
import { fadeUp, reveal } from './motion'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="shell">
        <SectionHeading title="Education" />
        <div className="space-y-6">
          {education.map((e) => (
            <motion.article key={e.qualification} variants={fadeUp} {...reveal} className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto]">
              <span className="icon-box !size-14"><GraduationCap size={28} aria-hidden="true" /></span>
              <div>
                <h3 className="text-2xl font-bold">{e.qualification}</h3>
                <p className="mt-1.5 text-lg">{e.institution}</p>
                <p className="text-muted">{e.location}</p>
                {e.score && <p className="mt-2 font-semibold text-cyan">{e.score}</p>}
                <h4 className="mt-6 text-sm text-muted">Relevant coursework</h4>
                <ul className="mt-2 flex flex-wrap gap-2">{e.coursework.map((c) => <li key={c} className="tag !text-text">{c}</li>)}</ul>
              </div>
              <p className="tag self-start justify-self-start whitespace-nowrap">{e.duration}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
