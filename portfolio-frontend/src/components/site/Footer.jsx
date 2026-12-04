import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'

export default function Footer() {
  return (
    <footer className="page mt-24 md:mt-32 pb-10">
      <div className="border-t border-paper-line pt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <Link to="/" className="font-display text-3xl md:text-4xl tracking-[-0.02em]">
            Cooked by Nikhil.
          </Link>
          <p className="text-ink-muted mt-2">
            © {new Date().getFullYear()} {profile.fullName} · {profile.location}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-soft">
          <li><a href={profile.social.email.url} className="hover:text-ink">Email</a></li>
          <li><a href={profile.social.linkedin.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a></li>
          <li><a href={profile.social.github.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a></li>
          <li><a href={profile.resumeUrl} download className="hover:text-ink">Resume</a></li>
        </ul>
      </div>
    </footer>
  )
}
