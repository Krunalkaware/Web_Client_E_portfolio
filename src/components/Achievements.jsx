import { motion } from 'framer-motion'
import { Sprout } from 'lucide-react'
import { activities } from '../data/portfolioData'
import { fadeUp, reveal } from './motion'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="section !pt-0">
      <div className="shell">
        <SectionHeading title="Activities and involvement" description="Community work outside the classroom." />
        <div className="space-y-6">
          {activities.map((a) => (
            <motion.article key={a.title} variants={fadeUp} {...reveal} className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto]">
              <span className="icon-box !size-14 !bg-cyan/12 !text-cyan"><Sprout size={28} aria-hidden="true" /></span>
              <div>
                <h3 className="text-2xl font-bold">{a.title}</h3>
                <p className="mt-1.5">{a.role}, {a.organisation}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-cyan">
                  {a.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <p className="tag self-start justify-self-start whitespace-nowrap">{a.date}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
