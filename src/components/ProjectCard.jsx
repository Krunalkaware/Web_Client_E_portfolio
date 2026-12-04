import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Github } from 'lucide-react'
import { fadeUp } from './motion'
import ProjectPreview from './ProjectPreview'

export default function ProjectCard({ title, kind, date, preview, description, features, stack, live, repo }) {
  return (
    <motion.div variants={fadeUp} className="h-full">
      <motion.article whileHover={{ y: -8 }} transition={{ duration: 0.25 }} className="card group flex h-full flex-col overflow-hidden">
        <ProjectPreview type={preview} />
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-2xl font-bold">{title}</h3>
            <span className="whitespace-nowrap text-sm text-muted">{date}</span>
          </div>
          <p className="mt-1 text-cyan">{kind}</p>
          <p className="mt-4 leading-relaxed text-muted">{description}</p>
          <ul className="mt-5 space-y-2.5">
            {features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[0.95rem]">
                <Check size={18} className="mt-0.5 shrink-0 text-blue" aria-hidden="true" />{f}
              </li>
            ))}
          </ul>
          <ul className="mb-7 mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
            {stack.map((s) => <li key={s} className="tag">{s}</li>)}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary" aria-label={`Open ${title} live demo in a new tab`}>
                Live demo <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label={`${title} source code on GitHub`}>
                <Github size={18} aria-hidden="true" /> Source code
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}
