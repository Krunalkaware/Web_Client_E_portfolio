import { certifications, navLinks } from './portfolioData'

// Hide links for sections that have no content yet.
export const visibleLinks = navLinks.filter((l) => l.id !== 'certifications' || certifications.length > 0)
export const sectionIds = visibleLinks.map((l) => l.id)
