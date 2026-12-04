import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

// One box of the bento grid. Tone sets the colours; everything else
// (size, padding, grid placement) comes from className and style.
export const TONES = {
  paper: 'bg-paper-tile text-ink border border-paper-line',
  sand: 'bg-paper-sand text-ink border border-paper-line',
  ink: 'bg-ink text-paper border border-ink',
  spice: 'bg-spice text-white border border-spice',
}

const reveal = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
}

const MotionLink = motion(Link)

export default function Tile({ to, href, tone = 'paper', delay = 0, className = '', style, children, ...rest }) {
  const props = {
    ...reveal,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
    className: `relative overflow-hidden rounded-tile ${TONES[tone]} ${className}`,
    style,
    ...rest,
  }

  if (to) return <MotionLink to={to} {...props}>{children}</MotionLink>
  if (href) return <motion.a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</motion.a>
  return <motion.div {...props}>{children}</motion.div>
}

export function Arrow({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={`w-5 h-5 ${className}`}>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowUpRight({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={`w-5 h-5 ${className}`}>
      <path d="M7 17L17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
