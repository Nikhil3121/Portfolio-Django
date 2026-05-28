import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillCategories } from '../../data/skills'
import SectionHeader from '../common/SectionHeader'

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id)
  const current = skillCategories.find((c) => c.id === active)

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Skills"
          title="Tools I"
          accent="actually use"
          description="Grouped by area. Each badge links to the projects where I've genuinely shipped with it — no fake percentages."
        />

        <div className="flex flex-wrap gap-2 mb-9">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-[0.15em] uppercase transition-colors ${
                active === cat.id
                  ? 'bg-cyber-cyan text-cyber-dark'
                  : 'text-white/45 border border-white/10 hover:text-white/75 hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap gap-2"
          >
            {current.skills.map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-cyber-cyan/30 transition-colors"
                title={
                  s.usedIn.length
                    ? `Used in: ${s.usedIn.join(', ')}`
                    : 'Learning / exploring'
                }
              >
                <span className="text-sm font-mono text-white/75">{s.name}</span>
                {s.usedIn.length > 0 ? (
                  <span className="text-[10px] font-mono text-cyber-cyan/70 px-1.5 py-0.5 rounded bg-cyber-cyan/10">
                    {s.usedIn.length} project{s.usedIn.length === 1 ? '' : 's'}
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-white/30 px-1.5 py-0.5 rounded bg-white/5">
                    learning
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
