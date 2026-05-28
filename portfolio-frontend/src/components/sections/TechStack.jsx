import { motion } from 'framer-motion'
import SectionHeader from '../common/SectionHeader'

const TECH_ROW = [
  { name: 'Python', color: '#3776AB' },
  { name: 'Django', color: '#0C4B33' },
  { name: 'Django REST', color: '#A30000' },
  { name: 'React', color: '#61DAFB' },
  { name: 'JavaScript', color: '#F7DF1E' },
  { name: 'Tailwind CSS', color: '#38BDF8' },
  { name: 'PostgreSQL', color: '#4169E1' },
  { name: 'SQLite', color: '#003B57' },
  { name: 'Git', color: '#F05032' },
  { name: 'Linux', color: '#FCC624' },
  { name: 'Vercel', color: '#FFFFFF' },
  { name: 'Render', color: '#46E3B7' },
]

function Marquee({ items, direction = 'left', duration = 35 }) {
  const doubled = [...items, ...items]
  const distance = items.length * 160
  return (
    <div className="overflow-hidden py-3">
      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: direction === 'left' ? [0, -distance] : [-distance, 0] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((t, i) => (
          <div
            key={`${t.name}-${i}`}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] flex-shrink-0 hover:border-cyber-cyan/30 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.color }} />
            <span className="text-sm font-mono text-white/55 whitespace-nowrap">{t.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function TechStack() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Stack"
          title="My"
          accent="toolkit"
          description="The tools I reach for first. Trimmed to what I genuinely use — no padding."
        />
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-r from-cyber-dark to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-l from-cyber-dark to-transparent" />
        <Marquee items={TECH_ROW} direction="left" duration={40} />
      </div>
    </section>
  )
}
