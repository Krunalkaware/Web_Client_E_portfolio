import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolioData'
import { reveal, stagger } from './motion'
import SectionHeading from './SectionHeading'
import SkillCard from './SkillCard'

// Column spans keep the five cards filling both rows on large screens.
const spans = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'md:col-span-2 lg:col-span-3']

export default function Skills() {
  return (
    <section id="skills" className="section border-y border-line/60 bg-panel/30">
      <div className="shell">
        <SectionHeading title="Technical skills" description="The languages, frameworks and tools I have used in my internship, projects and studies." />
        <motion.div variants={stagger} {...reveal} className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, i) => <SkillCard key={group.title} {...group} className={spans[i] ?? 'lg:col-span-2'} />)}
        </motion.div>
      </div>
    </section>
  )
}
