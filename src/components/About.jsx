import { motion } from 'framer-motion'
import { Target } from 'lucide-react'
import { about, profile } from '../data/portfolioData'
import { icons } from '../data/icons'
import { fadeUp, reveal, stagger } from './motion'
import ProfileImage from './ProfileImage'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <SectionHeading title="About me" description="A computer applications background with hands-on fintech development experience." />

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.aside variants={fadeUp} {...reveal} className="card self-start overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-blue/35 via-violet/25 to-cyan/20" />
            <div className="px-6 pb-6">
              <ProfileImage className="-mt-12 size-24 text-base" />
              <h3 className="mt-4 text-2xl font-bold">{profile.name}</h3>
              <p className="text-muted">{profile.role}</p>
              <dl className="mt-6 space-y-4 border-t border-line pt-6">
                {about.facts.map(({ icon, label, value }) => {
                  const Icon = icons[icon]
                  return (
                    <div key={label} className="flex gap-3">
                      <span className="icon-box"><Icon size={19} aria-hidden="true" /></span>
                      <div>
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    </div>
                  )
                })}
              </dl>
            </div>
          </motion.aside>

          <motion.div variants={stagger} {...reveal} className="space-y-5">
            {about.paragraphs.map((text) => (
              <motion.p key={text} variants={fadeUp} className="max-w-[68ch] text-lg leading-relaxed text-muted">{text}</motion.p>
            ))}
            <motion.div variants={fadeUp} className="flex gap-4 rounded-2xl border border-blue/30 bg-blue/8 p-5">
              <Target className="mt-1 shrink-0 text-cyan" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold">Career goal</h3>
                <p className="mt-1 text-muted">{about.goal}</p>
              </div>
            </motion.div>
            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {about.interests.map(({ icon, title, text }) => {
                const Icon = icons[icon]
                return (
                  <motion.article key={title} variants={fadeUp} className="card p-5">
                    <Icon className="text-blue" aria-hidden="true" />
                    <h3 className="mt-4 font-semibold leading-snug">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                  </motion.article>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
