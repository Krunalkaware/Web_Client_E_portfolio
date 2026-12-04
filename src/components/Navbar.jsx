import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { visibleLinks, sectionIds } from '../data/sections'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  // Close the menu first, then scroll: scrolling during the collapse gets cancelled by the browser.
  const goTo = (event, id) => {
    event.preventDefault()
    setOpen(false)
    window.history.pushState(null, '', `#${id}`)
    setTimeout(() => document.getElementById(id)?.scrollIntoView(), 300)
  }

  const linkClass = (id) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      active === id ? 'text-text' : 'text-muted hover:text-text'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-ink/85 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5 font-display text-lg font-bold" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-lg bg-blue text-sm text-ink">{profile.initials}</span>
          <span className="max-[360px]:hidden">{profile.name}</span>
        </a>

        <ul className="hidden items-center lg:flex">
          {visibleLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass(id)} aria-current={active === id ? 'location' : undefined}>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-raised" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="shell flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto pb-5 pt-2">
              {visibleLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => goTo(e, id)}
                    className={`block rounded-lg px-3 py-3 font-medium ${active === id ? 'bg-raised text-text' : 'text-muted'}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-blue to-cyan" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
