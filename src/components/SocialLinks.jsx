import { Github, Linkedin, Mail } from 'lucide-react'
import { profile, socials } from '../data/portfolioData'

const links = [
  { label: 'GitHub', href: socials.github, Icon: Github },
  { label: 'LinkedIn', href: socials.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
]

export default function SocialLinks() {
  return (
    <ul className="flex gap-3">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            className="icon-link"
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
          >
            <Icon size={20} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
