import { motion } from 'framer-motion'
import { education } from '../../data/education'
import SectionHeader from '../common/SectionHeader'

export default function Education() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          accent="background"
        />

        <div className="grid md:grid-cols-2 gap-5">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-xl p-6"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-display text-base font-bold text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-mono text-cyber-cyan/80 mt-1">{edu.institution}</p>
                </div>
                <span className="text-[10px] font-mono text-white/35 bg-white/5 px-2 py-1 rounded">
                  {edu.duration}
                </span>
              </div>
              <p className="text-sm text-white/55 leading-relaxed mb-4">{edu.description}</p>
              <ul className="space-y-1.5 mb-4">
                {edu.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-white/45">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-cyber-cyan/60 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="text-xs font-mono">
                <span className="text-white/30">Status:</span>{' '}
                <span className="text-cyber-cyan/85">{edu.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
