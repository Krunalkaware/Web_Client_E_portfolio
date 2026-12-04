import { profile } from '../data/portfolioData'

// Shows the photo when one is set, otherwise a monogram placeholder.
export default function ProfileImage({ className = '' }) {
  return (
    <div className={`shrink-0 rounded-full bg-gradient-to-br from-blue via-violet to-cyan p-[2px] ${className}`}>
      {profile.photo ? (
        <img src={profile.photo} alt={profile.name} className="size-full rounded-full object-cover" />
      ) : (
        <div className="grid size-full place-items-center rounded-full bg-panel font-display text-[1.6em] font-bold" role="img" aria-label={`${profile.name} initials`}>
          {profile.initials}
        </div>
      )}
    </div>
  )
}
