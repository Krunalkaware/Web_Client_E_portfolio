import { motion } from 'framer-motion'
import { fadeUp, reveal } from './motion'

export default function SectionHeading({ title, description }) {
  return (
    <motion.div variants={fadeUp} {...reveal} className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight sm:text-[2.6rem] sm:leading-tight">{title}</h2>
      {description && <p className="mt-3 text-lg leading-relaxed text-muted">{description}</p>}
    </motion.div>
  )
}
