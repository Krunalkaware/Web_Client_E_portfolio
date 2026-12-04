import { motion } from 'framer-motion'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { fadeUp, stagger } from './motion'
import PaymentFlow from './PaymentFlow'
import ProfileImage from './ProfileImage'
import SocialLinks from './SocialLinks'

export default function Hero() {
  const typed = useTypingEffect(profile.typingRoles)

  const trackPointer = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
  }

  return (
    <section id="home" onPointerMove={trackPointer} className="relative isolate overflow-hidden pb-20 pt-28 sm:pt-32 lg:flex lg:min-h-svh lg:items-center">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="dot-grid absolute inset-0" />
        <div className="spotlight absolute inset-0" />
        <div className="aurora -left-24 top-10 size-96 bg-blue" />
        <div className="aurora -right-20 bottom-0 size-80 bg-violet" style={{ animationDelay: '-8s' }} />
      </div>

      <div className="shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="flex items-center gap-4">
            <ProfileImage className="size-20 text-base sm:size-24" />
            <p className="flex items-center gap-1.5 text-muted">
              <MapPin size={17} aria-hidden="true" /> {profile.location}
            </p>
          </motion.div>

          <motion.h1 variants={fadeUp} className="mt-7 text-[clamp(3rem,9vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight">
            {profile.name}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-4 min-h-[1lh] font-display text-2xl font-semibold text-cyan max-[389px]:min-h-[2lh] sm:text-3xl">
            <span className="sr-only">{profile.role}</span>
            <span aria-hidden="true">{typed}<span className="caret ml-0.5 font-normal">|</span></span>
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{profile.summary}</motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn btn-primary">View projects <ArrowDown size={18} aria-hidden="true" /></a>
            <a href={profile.resume.href} download={profile.resume.fileName} className="btn btn-ghost">
              <Download size={18} aria-hidden="true" /> Download resume
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-6"><SocialLinks /></motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
          <PaymentFlow />
        </motion.div>
      </div>
    </section>
  )
}
