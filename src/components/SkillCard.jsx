import { motion } from 'framer-motion'
import { icons } from '../data/icons'
import { fadeUp } from './motion'

export default function SkillCard({ title, icon, skills, className = '' }) {
  const Icon = icons[icon]
  return (
    <motion.div variants={fadeUp} className={className}>
      <motion.article whileHover={{ y: -5 }} transition={{ duration: 0.2 }} className="card h-full p-6">
        <div className="flex items-center gap-3">
          <span className="icon-box"><Icon size={20} aria-hidden="true" /></span>
          <h3 className="text-xl font-semibold">{title}</h3>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => <li key={skill} className="tag !text-text">{skill}</li>)}
        </ul>
      </motion.article>
    </motion.div>
  )
}
