import { profile } from '../data/portfolioData'
import { visibleLinks } from '../data/sections'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-line pb-24 pt-14 sm:pb-12">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="font-display text-2xl font-bold">{profile.name}</a>
            <p className="mt-1 text-muted">{profile.role}, {profile.location}</p>
          </div>
          <SocialLinks />
        </div>
        <nav aria-label="Footer" className="mt-10 border-y border-line py-5">
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {visibleLinks.map(({ id, label }) => (
              <li key={id}><a href={`#${id}`} className="text-muted transition-colors hover:text-cyan">{label}</a></li>
            ))}
          </ul>
        </nav>
        <p className="mt-6 text-sm text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
