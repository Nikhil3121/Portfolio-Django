import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Link } from 'react-scroll'
import { profile } from '../../data/profile'
import { heroTechTags } from '../../data/skills'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../common/SocialIcons'
import MagneticButton from '../common/MagneticButton'
import HeroPortrait from '../common/HeroPortrait'

const StarField = lazy(() => import('../effects/StarField'))

function useIsDesktop() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover)')
    const update = () => setOk(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return ok
}

const FIRST_NAME = 'Nikhil'
const LAST_NAME = 'Kumar'

function StaggerWord({ word, color = 'inherit', delay = 0 }) {
  return (
    <span className="inline-block">
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.7,
            delay: delay + i * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: 'inline-block', color }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero() {
  const isDesktop = useIsDesktop()

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      {isDesktop && (
        <div className="absolute inset-0 z-0 opacity-70">
          <Suspense fallback={null}>
            <StarField />
          </Suspense>
        </div>
      )}

      <div className="relative z-10 section-container w-full">
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-16 items-center">
          {/* LEFT — text content */}
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs tracking-[0.3em] text-cyber-cyan/70 uppercase mb-5 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-cyber-cyan/40" />
              Hello, world.
            </motion.p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] font-bold leading-[0.95] tracking-[-0.02em] text-white">
              <span className="block">
                <StaggerWord word={FIRST_NAME} delay={0.05} />
              </span>
              <span className="block">
                <StaggerWord word={LAST_NAME} color="#00D9FF" delay={0.4} />
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.95, type: 'spring', stiffness: 300 }}
                  className="inline-block text-cyber-cyan"
                >
                  .
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05 }}
              className="mt-6 font-display text-2xl md:text-3xl text-white/55 font-medium"
            >
              {profile.title}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="flex items-center gap-3 mt-3 h-6"
            >
              <span className="text-white/30 font-mono text-sm">{'>'}</span>
              <TypeAnimation
                sequence={[
                  'Django + DRF on the backend',
                  2200,
                  'React + Tailwind on the frontend',
                  2200,
                  'MCA student · Noida, India',
                  2200,
                  'Open to internships & full-time roles',
                  2200,
                ]}
                wrapper="span"
                speed={55}
                repeat={Infinity}
                className="text-cyber-cyan/85 font-mono text-sm md:text-base"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.35 }}
              className="text-white/55 text-base leading-relaxed mt-7 mb-8 max-w-xl"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="flex flex-wrap gap-2 mb-9"
            >
              {heroTechTags.map((tag, i) => (
                <motion.span
                  key={tag.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.55 + i * 0.04 }}
                  className="tag cursor-default"
                >
                  {tag.label}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.7 }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <Link to="projects" smooth duration={700} offset={-80}>
                <MagneticButton
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative px-7 py-3 rounded font-mono text-xs font-medium tracking-[0.2em] uppercase text-cyber-dark bg-cyber-cyan overflow-hidden group"
                >
                  <span className="relative z-10">View Projects →</span>
                  <span
                    className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"
                  />
                </MagneticButton>
              </Link>

              <MagneticButton
                as={motion.a}
                href={profile.resumeUrl}
                download
                strength={0.2}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-7 py-3 rounded font-mono text-xs tracking-[0.2em] uppercase border border-white/15 text-white/70 hover:text-white hover:border-white/35 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Resume
              </MagneticButton>

              <Link to="contact" smooth duration={700} offset={-80}>
                <button className="px-3 py-3 font-mono text-xs tracking-[0.2em] uppercase text-white/45 hover:text-cyber-cyan transition-colors">
                  Contact →
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.85 }}
              className="flex items-center gap-4"
            >
              <span className="text-[10px] font-mono text-white/30 tracking-[0.3em] uppercase">
                Find me
              </span>
              <div className="flex-1 h-px bg-white/10 max-w-[60px]" />
              <a href={profile.social.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white/40 hover:text-cyber-cyan transition-colors p-1.5">
                <GitHubIcon className="w-[18px] h-[18px]" />
              </a>
              <a href={profile.social.linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/40 hover:text-cyber-cyan transition-colors p-1.5">
                <LinkedInIcon className="w-[18px] h-[18px]" />
              </a>
              <a href={profile.social.email.url} aria-label="Email" className="text-white/40 hover:text-cyber-cyan transition-colors p-1.5">
                <MailIcon className="w-[18px] h-[18px]" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — portrait (desktop only) */}
          <div className="hidden lg:block">
            <HeroPortrait />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-white/30 tracking-[0.3em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-cyber-cyan/40"
        />
      </motion.div>
    </div>
  )
}
