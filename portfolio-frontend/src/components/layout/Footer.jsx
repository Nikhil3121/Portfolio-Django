import { Link } from 'react-scroll'
import { profile } from '../../data/profile'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../common/SocialIcons'

const FOOTER_LINKS = [
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Experience', to: 'experience' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-8">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />

      <div className="section-container py-14">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 rounded-sm border border-cyber-cyan/60 rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center font-display text-cyber-cyan text-[11px] font-bold">
                  {profile.shortName.charAt(0)}
                </span>
              </div>
              <span className="font-display text-sm font-bold tracking-[0.15em] text-white">
                {profile.shortName}<span className="text-cyber-cyan">.</span>dev
              </span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed max-w-sm mb-4">
              Full Stack Developer based in {profile.location}. Open to internships,
              full-time roles, and freelance work.
            </p>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-[11px] font-mono text-white/45">
                <span className="text-green-400">Available</span> · response within 24h
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-mono tracking-[0.25em] text-white/35 uppercase mb-3">
              Navigate
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    smooth
                    duration={700}
                    offset={-80}
                    className="text-sm text-white/55 hover:text-cyber-cyan cursor-pointer transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-mono tracking-[0.25em] text-white/35 uppercase mb-3">
              Elsewhere
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={profile.social.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-cyber-cyan transition-colors group"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-cyber-cyan transition-colors group"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                  LinkedIn
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.social.email.url}
                  className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-cyber-cyan transition-colors"
                >
                  <MailIcon className="w-3.5 h-3.5" />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs font-mono text-white/30">
            © {new Date().getFullYear()} {profile.fullName}. Crafted in {profile.location}.
          </p>
          <p className="text-xs font-mono text-white/25">
            Built with React · Django · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
