import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../../data/profile'

const ITEMS = [
  { label: 'Work', hash: 'work' },
  { label: 'What I solve', hash: 'solve' },
  { label: 'AI', hash: 'ai' },
  { label: 'Journey', hash: 'journey' },
  { label: 'Contact', hash: 'contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the phone menu after any navigation.
  useEffect(() => setOpen(false), [pathname, hash])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        open
          ? 'bg-paper border-b border-paper-line'
          : scrolled
            ? 'bg-paper/95 backdrop-blur-sm border-b border-paper-line'
            : 'bg-paper border-b border-transparent'
      }`}
    >
      <nav className="page h-[72px] flex items-center justify-between gap-6" aria-label="Main">
        <Link to="/" className="flex items-baseline gap-2.5" aria-label={`${profile.fullName}, home`}>
          <span className="font-display text-[22px] font-medium tracking-[-0.01em]">{profile.fullName}</span>
          <span className="hidden sm:inline font-mono text-xs text-ink-muted">cooked by nikhil</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {ITEMS.map((item) => (
            <Link
              key={item.hash}
              to={`/#${item.hash}`}
              className="px-3.5 py-2 rounded-full text-[15px] text-ink-soft hover:text-ink hover:bg-paper-sand transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a href={profile.resumeUrl} download className="btn btn-primary ml-3 py-2.5">
            Resume
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden -mr-2 p-2 rounded-full hover:bg-paper-sand"
          aria-expanded={open}
          aria-controls="phone-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="phone-menu" className="lg:hidden page pb-6">
          <ul className="grid gap-1 border-t border-paper-line pt-4">
            {ITEMS.map((item) => (
              <li key={item.hash}>
                <Link to={`/#${item.hash}`} className="block py-3 font-display text-2xl">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={profile.resumeUrl} download className="btn btn-primary mt-4">
            Download resume
          </a>
        </div>
      )}
    </header>
  )
}
