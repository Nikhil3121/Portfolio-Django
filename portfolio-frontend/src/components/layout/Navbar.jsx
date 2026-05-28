import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { profile } from '../../data/profile'
import useStore from '../../store/useStore'

const NAV_ITEMS = [
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Experience', to: 'experience' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { setTerminalOpen, setAiOpen, activeSection } = useStore()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled ? 'glass border-b border-white/5 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="section-container flex items-center justify-between">
          <a href="/" className="group flex items-center gap-2 no-underline">
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 rounded-sm border border-cyber-cyan/60 rotate-45 group-hover:border-cyber-cyan transition-colors" />
              <span className="absolute inset-0 flex items-center justify-center font-display text-cyber-cyan text-[11px] font-bold">
                {profile.shortName.charAt(0)}
              </span>
            </div>
            <span className="font-display text-sm font-bold tracking-[0.15em] text-white group-hover:text-cyber-cyan transition-colors">
              {profile.shortName}
              <span className="text-cyber-cyan">.</span>
              dev
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy
                smooth
                offset={-80}
                duration={700}
                className="relative px-4 py-2 cursor-pointer group"
              >
                <span
                  className={`text-xs font-mono tracking-[0.15em] uppercase transition-colors ${
                    activeSection === item.to ? 'text-cyber-cyan' : 'text-white/55 group-hover:text-white'
                  }`}
                >
                  {item.label}
                </span>
                {activeSection === item.to && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-3 right-3 h-px bg-cyber-cyan"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTerminalOpen(true)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-white/10 hover:border-cyber-cyan/40 rounded text-white/50 hover:text-cyber-cyan text-xs font-mono tracking-[0.15em] transition-colors"
            >
              <span className="text-cyber-cyan">_</span> TERMINAL
            </button>
            <button
              onClick={() => setAiOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono tracking-[0.15em] text-cyber-cyan border border-cyber-cyan/30 hover:border-cyber-cyan/60 hover:bg-cyber-cyan/5 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
              AI
            </button>
            <button
              className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="block h-px bg-cyber-cyan/70"
                  animate={
                    mobileOpen
                      ? i === 0
                        ? { rotate: 45, y: 6, width: '100%' }
                        : i === 1
                        ? { opacity: 0, width: 0 }
                        : { rotate: -45, y: -6, width: '100%' }
                      : { rotate: 0, y: 0, opacity: 1, width: i === 1 ? '70%' : '100%' }
                  }
                  transition={{ duration: 0.2 }}
                />
              ))}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[58px] left-0 right-0 z-[99] glass border-b border-white/5 md:hidden"
          >
            <div className="section-container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item, i) => (
                <Link
                  key={item.to}
                  to={item.to}
                  spy
                  smooth
                  offset={-80}
                  duration={700}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-3 px-2 cursor-pointer border-b border-white/5"
                >
                  <span className="text-cyber-cyan/40 font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm font-mono tracking-[0.2em] text-white/65 uppercase">{item.label}</span>
                </Link>
              ))}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => { setTerminalOpen(true); setMobileOpen(false) }}
                  className="flex-1 py-2 border border-white/10 rounded text-xs font-mono text-white/50"
                >
                  TERMINAL
                </button>
                <button
                  onClick={() => { setAiOpen(true); setMobileOpen(false) }}
                  className="flex-1 py-2 rounded text-xs font-mono text-cyber-cyan border border-cyber-cyan/30 bg-cyber-cyan/5"
                >
                  AI
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
