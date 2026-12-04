import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { profile, socials } from '../data/portfolioData'
import { fadeUp, reveal, stagger } from './motion'
import ContactForm from './ContactForm'
import SectionHeading from './SectionHeading'

const short = (url) => url.replace(/^https:\/\/(www\.)?/, '')

const cards = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'LinkedIn', value: short(socials.linkedin), href: socials.linkedin, Icon: Linkedin },
  { label: 'GitHub', value: short(socials.github), href: socials.github, Icon: Github },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="section relative isolate overflow-hidden border-t border-line/60 bg-panel/30">
      <div className="aurora -right-32 top-10 -z-10 size-96 bg-blue" aria-hidden="true" />
      <div className="shell">
        <SectionHeading title="Let’s work together" description="Have a role, internship or project in mind? Send a message or reach me through any of these." />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div variants={stagger} {...reveal} className="space-y-4">
            {cards.map(({ label, value, href, Icon }) => (
              <motion.a
                key={label} variants={fadeUp} href={href} className="card group flex items-center gap-4 p-5"
                {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              >
                <span className="icon-box"><Icon size={20} aria-hidden="true" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{label}</span>
                  <span className="block break-all text-sm text-muted">{value}</span>
                </span>
                <ArrowUpRight size={19} className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
              </motion.a>
            ))}
            <button type="button" onClick={copyEmail} className="btn btn-ghost w-full">
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Email copied' : 'Copy email address'}</span>
            </button>
          </motion.div>
          <motion.div variants={fadeUp} {...reveal}><ContactForm /></motion.div>
        </div>
      </div>
    </section>
  )
}
