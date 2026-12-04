import { motion } from 'framer-motion'
import { Award, ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/portfolioData'
import { fadeUp, reveal, stagger } from './motion'
import SectionHeading from './SectionHeading'

// Renders only when certifications are added to portfolioData.js.
export default function Certifications() {
  if (certifications.length === 0) return null

  return (
    <section id="certifications" className="section !pt-0">
      <div className="shell">
        <SectionHeading title="Certifications" />
        <motion.ul variants={stagger} {...reveal} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <motion.li key={c.title} variants={fadeUp} className="card p-6">
              <Award className="text-cyan" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
              <p className="text-muted">{c.issuer}</p>
              {c.date && <p className="text-sm text-muted">{c.date}</p>}
              {c.link && (
                <a href={c.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-blue hover:underline">
                  View credential <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
