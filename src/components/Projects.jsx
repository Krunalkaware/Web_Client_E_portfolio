import { motion } from 'framer-motion'
import { Github } from 'lucide-react'
import { projects, socials } from '../data/portfolioData'
import { reveal, stagger } from './motion'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="section border-y border-line/60 bg-panel/30">
      <div className="shell">
        <SectionHeading title="Projects" description="Web applications I built, each with a live demo." />
        <motion.div variants={stagger} {...reveal} viewport={{ once: true, amount: 0.05 }} className="grid gap-7 lg:grid-cols-2">
          {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
        </motion.div>
        <div className="mt-10 flex justify-center">
          <a href={socials.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Github size={18} aria-hidden="true" /> Visit my GitHub profile
          </a>
        </div>
      </div>
    </section>
  )
}
